import { type ComponentType, StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

/**
 * Start a page in the browser. Built pages arrive pre-rendered and are hydrated; the dev
 * server sends an empty `#root`, which is rendered from scratch.
 */
export const mount = (Page: ComponentType) => {
  const container = document.getElementById("root");
  if (!container) return;

  const app = (
    <StrictMode>
      <Page />
    </StrictMode>
  );

  if (container.firstElementChild !== null) hydrateRoot(container, app);
  else createRoot(container).render(app);
};
