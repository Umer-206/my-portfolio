import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { buildHead, JSON_LD_ELEMENT_ID, type MetaTag } from "../../seo/head";
import { resolvePage } from "../../seo/routes";

/**
 * Keeps the document's crawler-facing metadata in sync on client-side
 * navigation.
 *
 * The static HTML already ships the full <head> for its route (generated from
 * the same buildHead() model), so this only matters after the first
 * navigation. Tags are upserted in place rather than rendered as JSX: a
 * rendered duplicate would leave the stale static tag first in the document,
 * and first is the copy consumers read.
 */

const upsertMeta = ({ attr, key, content }: MetaTag) => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
};

const setCanonical = (href: string | null) => {
  let tag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!href) {
    tag?.remove();
    return;
  }

  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", "canonical");
    document.head.appendChild(tag);
  }

  tag.setAttribute("href", href);
};

const setJsonLd = (json: string | null) => {
  let script = document.getElementById(JSON_LD_ELEMENT_ID);

  if (!json) {
    script?.remove();
    return;
  }

  if (!script) {
    script = document.createElement("script");
    script.id = JSON_LD_ELEMENT_ID;
    script.setAttribute("type", "application/ld+json");
    document.head.appendChild(script);
  }

  script.textContent = json;
};

export const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const head = buildHead(resolvePage(pathname));

    document.title = head.title;
    head.meta.forEach(upsertMeta);
    setCanonical(head.canonical);
    setJsonLd(head.jsonLd);
  }, [pathname]);

  return null;
};
