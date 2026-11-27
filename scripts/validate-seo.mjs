/**
 * Validates the crawler-facing build output in dist/. Run after `npm run build`:
 *
 *   npm run validate:seo
 *
 * Checks every URL in sitemap.xml: its HTML file exists, it has exactly one
 * title / description / robots / canonical, the canonical and og:url match the
 * sitemap URL, and the JSON-LD parses with one Person whose @id references all
 * resolve. Also checks robots.txt, llms.txt and the 404 page.
 *
 * If dist/404.html is absent (SPA build, before pre-rendering), only the root
 * page is checked, since every route serves the same index.html.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SITE_URL = "https://muhammadumeriqbal.com";
const PERSON_ID = `${SITE_URL}/#person`;
const DIST = "dist";

const errors = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);
const read = (file) => readFileSync(join(DIST, file), "utf8");

const count = (html, re) => (html.match(re) ?? []).length;
const attr = (html, re) => html.match(re)?.[1];
const decode = (s) =>
  s
    ?.replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const prerendered = existsSync(join(DIST, "404.html"));

// --- sitemap.xml ----------------------------------------------------------
const sitemap = read("sitemap.xml");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
if (!sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) fail("sitemap.xml", "missing XML declaration");
if (count(sitemap, /<url>/g) !== count(sitemap, /<\/url>/g)) fail("sitemap.xml", "unbalanced <url> tags");
if (new Set(locs).size !== locs.length) fail("sitemap.xml", "duplicate <loc> entries");
for (const loc of locs) {
  if (!loc.startsWith(`${SITE_URL}/`)) fail("sitemap.xml", `non-canonical host: ${loc}`);
  if (loc !== `${SITE_URL}/` && loc.endsWith("/")) fail("sitemap.xml", `trailing slash: ${loc}`);
}
const imageLocs = [...sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((m) => decode(m[1]));
for (const img of imageLocs) {
  const file = decodeURI(img.replace(SITE_URL, ""));
  if (!existsSync(join(DIST, file))) fail("sitemap.xml", `image not in build: ${img}`);
}

// --- robots.txt / llms.txt -----------------------------------------------
const robots = read("robots.txt");
if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) fail("robots.txt", "sitemap line missing or wrong host");
if (/^Disallow:\s*\/\s*$/m.test(robots)) fail("robots.txt", "blocks the whole site");

const llms = read("llms.txt");
if (!llms.startsWith("# Muhammad Umer Iqbal\n")) fail("llms.txt", "must start with the H1 name");
for (const url of llms.matchAll(/\]\((https?:[^)]+)\)/g)) {
  const u = url[1];
  if (u.startsWith(SITE_URL) && !locs.includes(u)) fail("llms.txt", `links to a URL not in the sitemap: ${u}`);
}

// --- per-page HTML ---------------------------------------------------------
const fileFor = (loc) => {
  const path = loc.replace(SITE_URL, "");
  return path === "/" ? "index.html" : `${path.slice(1)}.html`;
};

const checkGraph = (where, json) => {
  let data;
  try {
    data = JSON.parse(json);
  } catch (e) {
    fail(where, `JSON-LD does not parse: ${e.message}`);
    return;
  }
  if (data["@context"] !== "https://schema.org") fail(where, "JSON-LD @context is not https://schema.org");
  const graph = data["@graph"] ?? [];
  const ids = new Set();
  const collect = (node) => {
    if (Array.isArray(node)) return node.forEach(collect);
    if (node && typeof node === "object") {
      if (node["@id"] && node["@type"]) ids.add(node["@id"]);
      Object.values(node).forEach(collect);
    }
  };
  collect(graph);

  const persons = graph.filter((n) => n["@type"] === "Person");
  if (persons.length !== 1) fail(where, `expected 1 Person node, found ${persons.length}`);
  if (persons[0] && persons[0]["@id"] !== PERSON_ID) fail(where, `Person @id is ${persons[0]["@id"]}`);
  if (persons[0]?.worksFor) fail(where, "worksFor is present but the employer is not yet confirmed");

  const refs = [];
  const findRefs = (node) => {
    if (Array.isArray(node)) return node.forEach(findRefs);
    if (node && typeof node === "object") {
      const keys = Object.keys(node);
      if (keys.length === 1 && keys[0] === "@id") refs.push(node["@id"]);
      Object.values(node).forEach(findRefs);
    }
  };
  findRefs(graph);
  for (const r of refs) if (!ids.has(r)) fail(where, `dangling @id reference: ${r}`);
  for (const id of ids) if (!id.startsWith(SITE_URL)) fail(where, `@id on another host: ${id}`);
};

const checkPage = (loc) => {
  const file = fileFor(loc);
  if (!existsSync(join(DIST, file))) return fail(loc, `missing ${file}`);
  const html = read(file);
  const where = `${loc} (${file})`;

  for (const [label, re] of [
    ["<title>", /<title>/g],
    ['meta description', /<meta name="description"/g],
    ['meta robots', /<meta name="robots"/g],
    ["canonical", /<link rel="canonical"/g],
    ["JSON-LD", /<script type="application\/ld\+json"/g],
  ]) {
    const n = count(html, re);
    if (n !== 1) fail(where, `expected 1 ${label}, found ${n}`);
  }

  const canonical = decode(attr(html, /<link rel="canonical" href="([^"]+)"/));
  const ogUrl = decode(attr(html, /<meta property="og:url" content="([^"]+)"/));
  const robotsMeta = attr(html, /<meta name="robots" content="([^"]+)"/);
  const title = decode(attr(html, /<title>([^<]*)<\/title>/));
  const description = decode(attr(html, /<meta name="description" content="([^"]+)"/));

  if (canonical !== loc) fail(where, `canonical ${canonical} != sitemap ${loc}`);
  if (ogUrl !== loc) fail(where, `og:url ${ogUrl} != ${loc}`);
  if (robotsMeta?.includes("noindex")) fail(where, "indexable page is noindex");
  if (!title) fail(where, "empty title");
  if (!description) fail(where, "empty description");
  else if (description.length > 170) fail(where, `description is ${description.length} chars`);

  const ld = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
  if (ld) checkGraph(where, ld[1]);

  if (prerendered && /<div id="root"><\/div>/.test(html)) fail(where, "root element is empty (not pre-rendered)");

  return { loc, title, description };
};

const pages = (prerendered ? locs : [`${SITE_URL}/`]).map(checkPage).filter(Boolean);

const seenTitles = new Map();
const seenDescriptions = new Map();
for (const p of pages) {
  if (seenTitles.has(p.title)) fail(p.loc, `duplicate title with ${seenTitles.get(p.title)}`);
  if (seenDescriptions.has(p.description)) fail(p.loc, `duplicate description with ${seenDescriptions.get(p.description)}`);
  seenTitles.set(p.title, p.loc);
  seenDescriptions.set(p.description, p.loc);
}

// --- 404 page --------------------------------------------------------------
if (prerendered) {
  const html = read("404.html");
  if (!/<meta name="robots" content="noindex/.test(html)) fail("404.html", "must be noindex");
  if (/<link rel="canonical"/.test(html)) fail("404.html", "must not declare a canonical");
  if (/application\/ld\+json/.test(html)) fail("404.html", "must not carry JSON-LD");
}

// --- report ----------------------------------------------------------------
console.log(
  `Checked ${pages.length} page(s), ${locs.length} sitemap URLs, ${imageLocs.length} sitemap images` +
    (prerendered ? ", 404 page" : " (SPA build: root page only)"),
);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("All SEO checks passed.");
