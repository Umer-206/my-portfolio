/**
 * Builds the schema.org JSON-LD graph for a page.
 *
 * Every page emits the same Person and WebSite nodes (same @id), so crawlers
 * merge them into one entity no matter which URL they land on. Page-specific
 * nodes point back to them by @id instead of repeating them.
 */

import { ALUMNI_OF, ALUMNI_ORG_ID, PERSON, PERSON_ID, SITE_URL, WEBSITE_ID } from "./entity";
import type { ResolvedPage } from "./routes";

type Node = Record<string, unknown>;

const ref = (id: string) => ({ "@id": id });

const PORTRAIT_ID = `${SITE_URL}/#portrait`;

const personNode = (): Node => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: PERSON.name,
  alternateName: [...PERSON.alternateNames],
  url: `${SITE_URL}/`,
  image: {
    "@type": "ImageObject",
    "@id": PORTRAIT_ID,
    url: PERSON.image.url,
    contentUrl: PERSON.image.url,
    width: PERSON.image.width,
    height: PERSON.image.height,
    caption: PERSON.image.caption,
  },
  description: PERSON.description,
  jobTitle: PERSON.jobTitle,
  address: {
    "@type": "PostalAddress",
    addressLocality: PERSON.address.locality,
    addressRegion: PERSON.address.region,
    addressCountry: PERSON.address.country,
  },
  alumniOf: ref(ALUMNI_ORG_ID),
  knowsAbout: [...PERSON.knowsAbout],
  sameAs: [...PERSON.sameAs],
});

const alumniOrgNode = (): Node => ({
  "@type": "CollegeOrUniversity",
  "@id": ALUMNI_ORG_ID,
  name: ALUMNI_OF.name,
  url: ALUMNI_OF.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: ALUMNI_OF.locality,
    addressCountry: "PK",
  },
});

const websiteNode = (): Node => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: PERSON.name,
  description: PERSON.description,
  inLanguage: "en",
  publisher: ref(PERSON_ID),
  author: ref(PERSON_ID),
});

const PAGE_TYPE: Record<string, string> = {
  "/projects": "CollectionPage",
  "/contact": "ContactPage",
};

const webPageNode = (page: ResolvedPage): Node => {
  const node: Node = {
    "@type": PAGE_TYPE[page.path] ?? "WebPage",
    "@id": `${page.url}#webpage`,
    url: page.url,
    name: page.title,
    description: page.description,
    inLanguage: "en",
    isPartOf: ref(WEBSITE_ID),
  };

  // Project pages are about the project; Batch C adds a node for it.
  if (page.kind === "page") node.about = ref(PERSON_ID);
  if (page.path === "/") node.primaryImageOfPage = ref(PORTRAIT_ID);

  return node;
};

/** Returns null for pages that must not carry structured data (404s). */
export const buildJsonLd = (page: ResolvedPage): Node | null => {
  if (page.kind === "notFound") return null;

  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), alumniOrgNode(), websiteNode(), webPageNode(page)],
  };
};

/** JSON-LD safe to inline in a <script> tag: "<" can't close the element. */
export const serializeJsonLd = (data: Node) => JSON.stringify(data).replace(/</g, "\\u003c");
