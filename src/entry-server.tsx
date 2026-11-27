/**
 * Server entry, used only at build time by scripts/prerender.mjs to write a
 * static HTML file for every route. Never shipped to the browser.
 */
/* eslint-disable react-refresh/only-export-components -- build-only module, never hot-reloaded */

import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { buildHead, renderHeadHtml } from "./seo/head";
import { resolvePage } from "./seo/routes";

export { INDEXABLE_PATHS } from "./seo/routes";

/** Path rendered to 404.html. Any unknown path renders the same NotFound page. */
export const NOT_FOUND_PATH = "/404";

export const renderApp = (url: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

export const renderHead = (url: string) => renderHeadHtml(buildHead(resolvePage(url)));
