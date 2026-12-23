import { describe, expect, test } from "bun:test";

import { outputFile, PAGES } from "@/routes";
import { renderPage } from "@/ssr";

describe("every page pre-renders", () => {
  for (const { id } of PAGES) {
    test(id, () => {
      const page = renderPage(id);
      expect(page.html.length).toBeGreaterThan(100);
      expect(page.title).toContain("Franck DIOMANDE");
      expect(page.description.length).toBeGreaterThan(10);
    });
  }
});

describe("output files", () => {
  test("Cloudflare serves /resume from resume.html and unknown paths from 404.html", () => {
    expect(PAGES.map(({ id }) => outputFile(id))).toEqual(["index.html", "resume.html", "404.html"]);
  });
});

describe("content", () => {
  test("home links to the resume", () => {
    expect(renderPage("home").html).toContain('href="/resume"');
  });

  test("resume names the person", () => {
    expect(renderPage("resume").html).toContain("Franck");
  });
});
