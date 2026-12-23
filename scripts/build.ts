import { cp, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import tailwind from "bun-plugin-tailwind";

import publicAssets from "../plugins/public";
import { INDEXED_PAGES, outputFile, type PageIdType, PAGES } from "../src/routes";
import { SITE_URL } from "../src/site";
import type { RenderedPageType } from "../src/ssr";
import { DIST_DIR, PUBLIC_DIR, ROOT, SRC_DIR } from "./paths";

/**
 * Production build — `bun run build`:
 *   1. bundle src/ssr.tsx for Bun and pre-render every page;
 *   2. bundle the pages for the browser;
 *   3. fill each HTML template with its title, description and pre-rendered markup;
 *   4. add public/ (favicon, fonts), sitemap.xml, robots.txt and cache headers.
 */

type RenderType = (page: PageIdType) => RenderedPageType;

const PRODUCTION = { "process.env.NODE_ENV": JSON.stringify("production") };
/** Both bundles name imported pictures alike, so the pre-rendered markup and the browser agree on their URLs. */
const NAMING = {
  entry: "[dir]/[name].[ext]",
  chunk: "assets/[name]-[hash].[ext]",
  asset: "assets/[name]-[hash].[ext]",
};
const started = performance.now();

const templateOf = (page: PageIdType): string => path.join(SRC_DIR, "pages", page, "index.html");

/** `./resume/index.html` → `resume`. */
const pageOf = (artifactPath: string): PageIdType => path.basename(path.dirname(artifactPath)) as PageIdType;

const fail = (what: string, logs: readonly unknown[]): never => {
  console.error(`✗ ${what}`);
  for (const log of logs) console.error(log);
  process.exit(1);
};

const loadRenderer = async (): Promise<RenderType> => {
  // A folder of its own, so two builds running at once never read each other's bundle.
  const outdir = await mkdtemp(path.join(os.tmpdir(), "portfolio-ssr-"));
  const result = await Bun.build({
    entrypoints: [path.join(SRC_DIR, "ssr.tsx")],
    outdir,
    target: "bun",
    publicPath: "/",
    naming: NAMING,
    define: PRODUCTION,
  });
  if (!result.success) return fail("server bundle", result.logs);

  const { renderPage } = (await import(path.join(outdir, "ssr.js"))) as { renderPage: RenderType };
  await rm(outdir, { recursive: true, force: true });
  return renderPage;
};

const escapeAttribute = (value: string): string =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const pageUrl = (page: PageIdType): string => {
  const file = outputFile(page);
  return `${SITE_URL}/${file === "index.html" ? "" : file.replace(/\.html$/, "")}`;
};

/** Set the title and description, and put the pre-rendered markup into `#root`. */
const finalize = (html: string, page: PageIdType, rendered: RenderedPageType): string =>
  new HTMLRewriter()
    .on("title", {
      element(element) {
        element.setInnerContent(rendered.title);
      },
    })
    .on("head", {
      element(element) {
        const tags = [`<meta name="description" content="${escapeAttribute(rendered.description)}" />`];
        if (page !== "not-found") tags.push(`<link rel="canonical" href="${pageUrl(page)}" />`);
        element.append(`\n    ${tags.join("\n    ")}\n  `, { html: true });
      },
    })
    .on("#root", {
      element(element) {
        element.setInnerContent(rendered.html, { html: true });
      },
    })
    .transform(html);

const sitemap = (): string =>
  [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...INDEXED_PAGES.map(({ id }) => `  <url><loc>${pageUrl(id)}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");

const robots = (): string => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

const render = await loadRenderer();
console.log("Building the site…");

await rm(DIST_DIR, { recursive: true, force: true });
await cp(PUBLIC_DIR, DIST_DIR, { recursive: true });

const result = await Bun.build({
  entrypoints: PAGES.map(({ id }) => templateOf(id)),
  target: "browser",
  minify: true,
  splitting: true,
  publicPath: "/",
  naming: NAMING,
  define: PRODUCTION,
  plugins: [tailwind, publicAssets],
});
if (!result.success) fail("browser bundle", result.logs);

for (const artifact of result.outputs) {
  if (artifact.path.endsWith(".html")) {
    const page = pageOf(artifact.path);
    await Bun.write(path.join(DIST_DIR, outputFile(page)), finalize(await artifact.text(), page, render(page)));
  } else {
    await Bun.write(path.join(DIST_DIR, artifact.path), artifact);
  }
}

await Bun.write(path.join(DIST_DIR, "sitemap.xml"), sitemap());
await Bun.write(path.join(DIST_DIR, "robots.txt"), robots());
// Cloudflare reads _headers: bundled files carry their hash, so they never change.
await Bun.write(
  path.join(DIST_DIR, "_headers"),
  [
    "/assets/*\n  Cache-Control: public, max-age=31536000, immutable",
    "/fonts/*\n  Cache-Control: public, max-age=604800",
    "",
  ].join("\n"),
);

console.log(`✓ ${path.relative(ROOT, DIST_DIR)}/ in ${((performance.now() - started) / 1000).toFixed(1)}s`);
