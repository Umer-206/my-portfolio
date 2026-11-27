/**
 * The complete crawler-facing <head> for a page, as plain data.
 *
 * Two consumers apply the same model, so the build output and the live DOM
 * can't drift apart:
 * - renderHeadHtml(): the build writes it into the static HTML.
 * - components/layout/Seo.tsx: updates the DOM on client-side navigation.
 */

import { PERSON } from "./entity";
import type { ResolvedPage } from "./routes";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "./seo.config";
import { buildJsonLd, serializeJsonLd } from "./structuredData";

export interface MetaTag {
  attr: "name" | "property";
  key: string;
  content: string;
}

export interface HeadModel {
  title: string;
  meta: MetaTag[];
  /** Null on pages that must not declare a canonical (404s). */
  canonical: string | null;
  /** Serialized JSON-LD, or null when the page carries none. */
  jsonLd: string | null;
}

export const JSON_LD_ELEMENT_ID = "structured-data";

const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1";

export const buildHead = (page: ResolvedPage): HeadModel => {
  const indexable = page.kind !== "notFound";
  const imageAlt = PERSON.image.caption;
  const jsonLd = buildJsonLd(page);

  const meta: MetaTag[] = [
    { attr: "name", key: "description", content: page.description },
    { attr: "name", key: "robots", content: indexable ? INDEX_ROBOTS : "noindex, follow" },
    { attr: "name", key: "author", content: SITE_NAME },

    { attr: "property", key: "og:type", content: page.path === "/" ? "profile" : "website" },
    { attr: "property", key: "og:site_name", content: SITE_NAME },
    { attr: "property", key: "og:locale", content: "en_US" },
    { attr: "property", key: "og:url", content: page.url },
    { attr: "property", key: "og:title", content: page.title },
    { attr: "property", key: "og:description", content: page.description },
    { attr: "property", key: "og:image", content: DEFAULT_OG_IMAGE },
    { attr: "property", key: "og:image:width", content: String(PERSON.image.width) },
    { attr: "property", key: "og:image:height", content: String(PERSON.image.height) },
    { attr: "property", key: "og:image:alt", content: imageAlt },

    { attr: "name", key: "twitter:card", content: "summary_large_image" },
    { attr: "name", key: "twitter:title", content: page.title },
    { attr: "name", key: "twitter:description", content: page.description },
    { attr: "name", key: "twitter:image", content: DEFAULT_OG_IMAGE },
    { attr: "name", key: "twitter:image:alt", content: imageAlt },
  ];

  return {
    title: page.title,
    meta,
    canonical: indexable ? page.url : null,
    jsonLd: jsonLd ? serializeJsonLd(jsonLd) : null,
  };
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export const renderHeadHtml = (head: HeadModel) =>
  [
    `<title>${escapeHtml(head.title)}</title>`,
    ...head.meta.map((m) => `<meta ${m.attr}="${m.key}" content="${escapeHtml(m.content)}" />`),
    head.canonical && `<link rel="canonical" href="${escapeHtml(head.canonical)}" />`,
    head.jsonLd &&
      `<script type="application/ld+json" id="${JSON_LD_ELEMENT_ID}">${head.jsonLd}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
