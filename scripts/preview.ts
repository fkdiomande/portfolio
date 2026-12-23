import path from "node:path";

import { DIST_DIR } from "./paths";

/** Serve dist/ the way Cloudflare does: `/resume` → `resume.html`, and `404.html` for anything else. */
const resolve = async (pathname: string): Promise<{ file: ReturnType<typeof Bun.file>; status: number }> => {
  const clean = path.normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  const candidates = clean.endsWith("/") ? [`${clean}index.html`] : [clean, `${clean}.html`, `${clean}/index.html`];

  for (const candidate of candidates) {
    const file = Bun.file(path.join(DIST_DIR, candidate));
    if (await file.exists()) return { file, status: 200 };
  }

  return { file: Bun.file(path.join(DIST_DIR, "404.html")), status: 404 };
};

const server = Bun.serve({
  port: Number(process.env.PORT ?? 4322),
  async fetch(request) {
    const { pathname } = new URL(request.url);
    const { file, status } = await resolve(pathname);
    const immutable = pathname.startsWith("/assets/");
    return new Response(file, {
      status,
      headers: immutable ? { "Cache-Control": "public, max-age=31536000, immutable" } : {},
    });
  },
});

console.log(`Previewing dist/ → ${server.url.href}`);
