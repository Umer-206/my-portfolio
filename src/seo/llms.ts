import { PROJECTS } from "../components/projects/projects.data";
import { PERSON, PROFILES, SITE_URL } from "./entity";
import { projectPath, toAbsoluteUrl } from "./routes";
import { PAGE_SEO } from "./seo.config";

/**
 * /llms.txt — a plain-text map of the site for language-model tools
 * (format: https://llmstxt.org). No AI provider has committed to reading it;
 * it is cheap to serve and states the same verified facts as the JSON-LD.
 */
export const buildLlmsTxt = () => {
  const pages = Object.entries(PAGE_SEO)
    .filter(([path]) => path !== "/")
    .map(([path, page]) => `- [${page.label}](${toAbsoluteUrl(path)}): ${page.description}`);

  const projects = PROJECTS.map(
    (p) => `- [${p.title}](${toAbsoluteUrl(projectPath(p.slug))}): ${p.summary}`,
  );

  return [
    `# ${PERSON.name}`,
    ``,
    `> ${PERSON.description}`,
    ``,
    `Official website: ${SITE_URL}/`,
    `Name also written as: ${PERSON.alternateNames.join(", ")}.`,
    `Role: ${PERSON.jobTitle}. Location: ${PERSON.address.locality}, ${PERSON.address.region}, Pakistan.`,
    ``,
    `## Official profiles`,
    ``,
    `- [LinkedIn](${PROFILES.linkedin}): professional profile of ${PERSON.name}`,
    `- [GitHub](${PROFILES.github}): source code for many of the projects below`,
    ``,
    `## Pages`,
    ``,
    ...pages,
    ``,
    `## Projects`,
    ``,
    ...projects,
    ``,
  ].join("\n");
};
