import path from "node:path";

import type { HTMLBundle } from "bun";

import home from "../src/pages/home/index.html";
import notFound from "../src/pages/not-found/index.html";
import resume from "../src/pages/resume/index.html";
import { PUBLIC_DIR } from "./paths";

/** Files in `public/` are served from the site root, as in the build. */
const publicRoutes: Record<string, () => Response> = {};
for (const file of new Bun.Glob("**/*").scanSync({ cwd: PUBLIC_DIR })) {
  publicRoutes[`/${file}`] = () => new Response(Bun.file(path.join(PUBLIC_DIR, file)));
}

const pageRoutes: Record<string, HTMLBundle> = {
  "/": home,
  "/resume": resume,
  "/resume/": resume,
};

const server = Bun.serve({
  port: Number(process.env.PORT ?? 4321),
  development: { hmr: true, console: true },
  routes: {
    ...pageRoutes,
    ...publicRoutes,
    "/*": notFound,
  },
});

console.log(`Portfolio → ${server.url.href}`);
