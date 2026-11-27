import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";

const container = document.getElementById("root")!;

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Production pages are pre-rendered (scripts/prerender.mjs), so React adopts
// the existing markup. Two cases render from scratch instead:
// - the dev server, which serves an empty #root;
// - URLs with a query string (e.g. /projects?type=ai), whose filtered content
//   differs from the unfiltered page that was pre-rendered.
if (container.hasChildNodes() && !window.location.search) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
