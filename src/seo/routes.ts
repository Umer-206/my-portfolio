import { PROJECTS, type Project } from "../components/projects/projects.data";
import { PAGE_SEO, SITE_NAME, SITE_URL } from "./seo.config";

export interface ResolvedPage {
  kind: "page" | "project" | "notFound";
  /** Normalised path: no trailing slash except the root "/". */
  path: string;
  /** Absolute canonical URL. The root keeps its trailing slash. */
  url: string;
  title: string;
  description: string;
  project?: Project;
}

/** "/skills/" -> "/skills"; "" -> "/". */
export const normalizePath = (pathname: string) => {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
};

export const toAbsoluteUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

export const projectPath = (slug: string) => `/projects/${slug}`;

/** Every indexable path, in sitemap order. */
export const INDEXABLE_PATHS = [
  ...Object.keys(PAGE_SEO),
  ...PROJECTS.map((p) => projectPath(p.slug)),
];

/** Maps any pathname to the metadata that describes it. */
export const resolvePage = (pathname: string): ResolvedPage => {
  const path = normalizePath(pathname);
  const url = toAbsoluteUrl(path);

  const page = PAGE_SEO[path];
  if (page) return { kind: "page", path, url, title: page.title, description: page.description };

  const project = PROJECTS.find((p) => projectPath(p.slug) === path);
  if (project) {
    return {
      kind: "project",
      path,
      url,
      title: `${project.title} | ${SITE_NAME}`,
      description: project.summary,
      project,
    };
  }

  return {
    kind: "notFound",
    path,
    url,
    title: `Page not found | ${SITE_NAME}`,
    description: "This page does not exist.",
  };
};
