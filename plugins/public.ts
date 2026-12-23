import { readdirSync } from "node:fs";
import path from "node:path";

import type { BunPlugin } from "bun";

const ROOT = path.resolve(import.meta.dir, "..");
const PUBLIC_DIR = path.join(ROOT, "public");

/** Top-level entries of `public/`, which the dev server and the build both serve from the site root. */
const publicEntries = (): Set<string> => {
  try {
    return new Set(readdirSync(PUBLIC_DIR));
  } catch {
    // No public directory yet.
    return new Set();
  }
};

/**
 * HTML and CSS may point at files served from the site root (`/fonts/…`, `/favicon.svg`).
 * Bun would otherwise resolve those absolute paths against the file system
 * and fail, or inline the fonts into the stylesheet as base64. Keep them as plain URLs instead.
 *
 * CSS hands the plugin the URL as written; HTML hands it already joined onto the project
 * directory, so both shapes are mapped back to the root-relative URL.
 */
const publicAssets: BunPlugin = {
  name: "portfolio-public-assets",
  setup(build) {
    const entries = publicEntries();

    build.onResolve({ filter: /^\// }, ({ path: specifier }) => {
      const url = specifier.startsWith(`${ROOT}/`) ? specifier.slice(ROOT.length) : specifier;
      const [, first = ""] = url.split("/");
      return entries.has(first) ? { path: url, external: true } : undefined;
    });
  },
};

export default publicAssets;
