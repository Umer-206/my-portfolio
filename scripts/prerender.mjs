/**
 * Writes a static HTML file for every route, after `vite build` (client) and
 * `vite build --ssr src/entry-server.tsx` (server bundle in dist-ssr/).
 *
 * Each file is dist/index.html with:
 * - the route's own <head> block swapped in between the seo markers;
 * - the route's rendered markup inside <div id="root">, which the client
 *   then hydrates (see src/main.tsx).
 *
 * Output layout matches vercel.json ("cleanUrls"): /projects -> projects.html,
 * /projects/x -> projects/x.html, unknown URLs -> 404.html (404 status).
 */

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const DIST = resolve("dist");
const SERVER_DIST = resolve("dist-ssr");
const HEAD_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const EMPTY_ROOT = '<div id="root"></div>';

const { renderApp, renderHead, INDEXABLE_PATHS, NOT_FOUND_PATH } = await import(
  pathToFileURL(join(SERVER_DIST, "entry-server.js")).href
);

const template = readFileSync(join(DIST, "index.html"), "utf8");
if (!HEAD_BLOCK.test(template)) throw new Error("dist/index.html has no seo:start/seo:end block");
if (!template.includes(EMPTY_ROOT)) throw new Error(`dist/index.html has no ${EMPTY_ROOT}`);

const fileFor = (path) => {
  if (path === "/") return "index.html";
  if (path === NOT_FOUND_PATH) return "404.html";
  return `${path.slice(1)}.html`;
};

for (const path of [...INDEXABLE_PATHS, NOT_FOUND_PATH]) {
  const html = template
    .replace(HEAD_BLOCK, () => `<!--seo:start-->\n    ${renderHead(path)}\n    <!--seo:end-->`)
    .replace(EMPTY_ROOT, () => `<div id="root">${renderApp(path)}</div>`);

  const file = join(DIST, fileFor(path));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

rmSync(SERVER_DIST, { recursive: true, force: true });
console.log(`Pre-rendered ${INDEXABLE_PATHS.length} routes + 404.html`);
