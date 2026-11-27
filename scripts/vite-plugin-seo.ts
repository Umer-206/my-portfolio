/**
 * Build-time SEO output, generated from src/seo (the single source of truth):
 * - injects the home page <head> tags into index.html at <!--seo-head-->
 * - emits /sitemap.xml and /llms.txt into the build (and serves them in dev)
 *
 * The injected block is wrapped in seo:start / seo:end markers so a later step
 * can swap in each route's own head.
 */

import { existsSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import { buildHead, renderHeadHtml } from "../src/seo/head";
import { buildLlmsTxt } from "../src/seo/llms";
import { resolvePage } from "../src/seo/routes";
import { buildSitemap } from "../src/seo/sitemap";

export const HEAD_PLACEHOLDER = "<!--seo-head-->";
export const HEAD_START = "<!--seo:start-->";
export const HEAD_END = "<!--seo:end-->";

export const headBlockFor = (pathname: string) =>
  `${HEAD_START}\n    ${renderHeadHtml(buildHead(resolvePage(pathname)))}\n    ${HEAD_END}`;

/** Only list images that are actually published from public/. */
const isPublished = (src: string) => existsSync(resolve("public", `.${src}`));

const GENERATED_FILES: Record<string, { type: string; build: () => string }> = {
  "/sitemap.xml": { type: "application/xml; charset=utf-8", build: () => buildSitemap(isPublished) },
  "/llms.txt": { type: "text/plain; charset=utf-8", build: buildLlmsTxt },
};

export const seoPlugin = (): Plugin => {
  let isSsrBuild = false;

  return {
    name: "portfolio-seo",

    configResolved(config) {
      isSsrBuild = !!config.build.ssr;
    },

    transformIndexHtml(html) {
      if (!html.includes(HEAD_PLACEHOLDER)) {
        throw new Error(`index.html is missing the ${HEAD_PLACEHOLDER} placeholder`);
      }
      return html.replace(HEAD_PLACEHOLDER, headBlockFor("/"));
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = req.url && GENERATED_FILES[req.url.split("?")[0]];
        if (!file) return next();
        res.setHeader("Content-Type", file.type);
        res.end(file.build());
      });
    },

    generateBundle() {
      // The server bundle (dist-ssr) is build scaffolding, not a site.
      if (isSsrBuild) return;
      for (const [path, file] of Object.entries(GENERATED_FILES)) {
        this.emitFile({ type: "asset", fileName: path.slice(1), source: file.build() });
      }
    },
  };
};
