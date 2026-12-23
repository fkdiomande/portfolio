# Portfolio

Franck Diomande's portfolio (`/`) and resume (`/resume`). React pages bundled by Bun's HTML bundler, pre-rendered at build time and hydrated in the browser, styled with Tailwind CSS 4. No framework: the same setup as the System one landing site.

## Requirements

[Bun](https://bun.com) 1.4 or newer. The font (Roboto, variable) is in `public/fonts`.

```bash
bun install
bun run dev        # http://localhost:4321 — hot reload
bun run build      # dist/ — the static site
bun run preview    # http://localhost:4322 — serve dist/ like Cloudflare does
bun run deploy     # build, then wrangler pages deploy dist
bun run test && bun run lint && bun run fmt
```

## How it is built

| Path                    | What                                                                                |
| ----------------------- | ----------------------------------------------------------------------------------- |
| `src/pages/<id>/`       | One page: `index.html` (the template), `main.tsx` (hydrates it), the page component |
| `src/routes.ts`         | The pages and the file each one becomes in `dist/`                                  |
| `src/ssr.tsx`           | Renders a page to HTML at build time, with its title and description                |
| `src/components/`       | The home page's sections; `ui/` holds the component kit                             |
| `src/assets/`           | Pictures imported by the components (bundled with a content hash)                   |
| `src/styles/global.css` | Tailwind, the theme tokens, the font faces; `sections/` holds per-section styles    |
| `public/`               | Served as is from the site root: favicon, fonts                                     |
| `scripts/`              | `dev.ts`, `build.ts`, `preview.ts`                                                  |
| `plugins/public.ts`     | Keeps root URLs (`/fonts/…`) as plain URLs instead of bundling them                 |

`bun run build` bundles `src/ssr.tsx` for Bun and pre-renders every page, bundles the pages for the browser, puts each page's markup, title and description into its template, and writes `index.html`, `resume.html`, `404.html`, `sitemap.xml`, `robots.txt` and a `_headers` file (long caching for hashed `assets/`) to `dist/`. Cloudflare Pages serves `/resume` from `resume.html` and unknown paths from `404.html` with no other configuration.

The resume's **Download PDF** button renders the sheet with `html2canvas-pro` and `jsPDF`, loaded only when it is pressed.
