import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";

import { HomePage, meta as homeMeta } from "@/pages/home/HomePage";
import { meta as notFoundMeta, NotFoundPage } from "@/pages/not-found/NotFoundPage";
import { meta as resumeMeta, ResumePage } from "@/pages/resume/ResumePage";
import type { PageIdType } from "@/routes";

export type PageMetaType = { title: string; description: string };

const PAGES: Record<PageIdType, { Page: ComponentType; meta: PageMetaType }> = {
  home: { Page: HomePage, meta: homeMeta },
  resume: { Page: ResumePage, meta: resumeMeta },
  "not-found": { Page: NotFoundPage, meta: notFoundMeta },
};

export type RenderedPageType = PageMetaType & {
  /** The markup of `#root`, hydrated by src/mount.tsx in the browser. */
  html: string;
};

/** Render a page at build time — the same tree the browser hydrates. */
export const renderPage = (page: PageIdType): RenderedPageType => {
  const { Page, meta } = PAGES[page];
  return { html: renderToString(<Page />), ...meta };
};
