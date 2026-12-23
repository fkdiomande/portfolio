import path from "node:path";

/** The portfolio project root. */
export const ROOT = path.resolve(import.meta.dir, "..");

export const SRC_DIR = path.join(ROOT, "src");
export const PUBLIC_DIR = path.join(ROOT, "public");
/** Where `bun run build` writes the site. `PORTFOLIO_DIST` sends it elsewhere. */
export const DIST_DIR = process.env.PORTFOLIO_DIST ? path.resolve(process.env.PORTFOLIO_DIST) : path.join(ROOT, "dist");
