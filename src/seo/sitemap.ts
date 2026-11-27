import { PROJECTS } from "../components/projects/projects.data";
import { PERSON, SITE_URL } from "./entity";
import { INDEXABLE_PATHS, projectPath, toAbsoluteUrl } from "./routes";

/** Images that appear on a page, for Google Images discovery. */
const HOME_IMAGES = ["/p1111.png", PERSON.image.url.replace(SITE_URL, "")];

const imagesFor = (path: string): string[] => {
  if (path === "/") return HOME_IMAGES;
  const project = PROJECTS.find((p) => projectPath(p.slug) === path);
  if (!project) return [];
  return [project.image, ...(project.screenshots ?? [])].filter((src): src is string => !!src);
};

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/**
 * sitemap.xml for every indexable route.
 *
 * <lastmod> is omitted on purpose: there is no reliable per-page modified date,
 * and Google ignores lastmod values that aren't consistently accurate.
 * <changefreq> and <priority> are omitted because Google ignores them.
 */
export const buildSitemap = (imageExists: (src: string) => boolean = () => true) => {
  const urls = INDEXABLE_PATHS.map((path) => {
    const images = imagesFor(path)
      .filter(imageExists)
      .map(
        (src) =>
          `\n    <image:image><image:loc>${escapeXml(SITE_URL + encodeURI(src))}</image:loc></image:image>`,
      )
      .join("");
    return `  <url>\n    <loc>${escapeXml(toAbsoluteUrl(path))}</loc>${images}\n  </url>`;
  });

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`,
    ...urls,
    `</urlset>`,
    ``,
  ].join("\n");
};
