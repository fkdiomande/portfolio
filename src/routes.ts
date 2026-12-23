/** Every page of the site. Each one is its own HTML entry point (`src/pages/<id>/index.html`). */
export const PAGES = [
  { id: "home", path: "/" },
  { id: "resume", path: "/resume" },
  { id: "not-found", path: "/404" },
] as const;

export type PageIdType = (typeof PAGES)[number]["id"];

/** Pages listed in the sitemap and served by the dev server: everything but the 404. */
export const INDEXED_PAGES = PAGES.filter((page) => page.id !== "not-found");

/** Where `bun run build` writes a page in dist/: `index.html`, `resume.html`, `404.html`. */
export const outputFile = (id: PageIdType): string => {
  if (id === "home") return "index.html";
  if (id === "not-found") return "404.html";
  return `${id}.html`;
};
