# Portfolio

Franck Diomande's portfolio (`/`) and resume (`/resume`). React pages bundled by Bun's HTML bundler, pre-rendered at build time and hydrated in the browser, styled with Tailwind CSS 4. No framework: the same setup as the System one landing site.

## Requirements

[Bun](https://bun.com) 1.4 or newer. The font (Roboto, variable) is in `public/fonts`.

```bash
bun install
bun run dev        # http://localhost:4321 — hot reload
bun run build      # dist/ — the static site
bun run preview    # http://localhost:4322 — serve dist/ like Cloudflare does
bun run test && bun run lint && bun run fmt
```

## How it is built

| Path                   | What                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------ |
| `src/routes.ts`        | The pages and the file each one becomes in `dist/`                                         |
| `src/pages/<id>/`      | One page: `index.html` (the template), `main.tsx` (its browser entry), the page component  |
| `src/ssr.tsx`          | Renders a page to HTML at build time, with its title and description                       |
| `src/mount.tsx`        | Starts a page in the browser: hydrates a pre-rendered one, renders from scratch in dev     |
| `src/site.ts`          | The site's address and name                                                                |
| `src/components/`      | The home page's sections; `ui/` holds the component kit                                    |
| `src/lib/`             | Shared helpers: `cn` for class names, a strict React context                               |
| `src/assets/`          | Pictures imported by the components (bundled with a content hash)                          |
| `src/styles/`          | `global.css` (Tailwind, the theme tokens), `fonts.css`, `sections/` for per-section styles |
| `public/`              | Served as is from the site root: favicon, fonts                                            |
| `plugins/public.ts`    | Keeps root URLs (`/fonts/…`) as plain URLs instead of bundling them                        |
| `scripts/`             | `dev.ts`, `build.ts`, `preview.ts`, and `paths.ts` (the folders they share)                |
| `tests/render.test.ts` | Checks that every page pre-renders, the output file names and basic content                |
| `package.json`         | Scripts and dependencies                                                                   |
| `bunfig.toml`          | Bun's dev server plugins and formatting rules                                              |
| `tsconfig.json`        | TypeScript options and the `@/*` alias for `src/*`                                         |

`bun run build` bundles `src/ssr.tsx` for Bun and pre-renders every page, bundles the pages for the browser, puts each page's markup, title and description into its template, and writes `index.html`, `resume.html`, `404.html`, `sitemap.xml`, `robots.txt` and a `_headers` file (long caching for hashed `assets/`) to `dist/`. Cloudflare Pages serves `/resume` from `resume.html` and unknown paths from `404.html` with no other configuration.

The resume's **Download PDF** button renders the sheet with `html2canvas-pro` and `jsPDF`, loaded only when it is pressed.

### Pages

| Page        | URL              | Output        |
| ----------- | ---------------- | ------------- |
| `home`      | `/`              | `index.html`  |
| `resume`    | `/resume`        | `resume.html` |
| `not-found` | any unknown path | `404.html`    |

The home page (`src/pages/home/HomePage.tsx`) shows its sections in this order: Hero, Skills, Front, Back, Ai, DevOps, Soft, Experiences, Footer. Each one is a file of that name in `src/components/`.

### Adding a page

1. Create `src/pages/<id>/` with `index.html`, `main.tsx` and the page component, which also exports its `meta` (title and description). Copy an existing page to start.
2. Add it to `PAGES` in `src/routes.ts`, with `/<id>` as its path: the build writes it to `<id>.html`.
3. Add its component and `meta` to `PAGES` in `src/ssr.tsx`.
4. Import its `index.html` in `scripts/dev.ts` and add its URL to `pageRoutes`, with and without a trailing slash.
5. Add its output file to the expected list in `tests/render.test.ts`, in the order of `PAGES`.
