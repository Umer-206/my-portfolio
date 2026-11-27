/**
 * Title and description for every static route.
 *
 * Keys must match the route paths declared in App.tsx. The sitemap, llms.txt
 * and the per-route <head> are generated from this table plus PROJECTS, so a
 * route added here is picked up everywhere else automatically.
 *
 * Descriptions state only verified facts — see the PENDING note in entity.ts.
 */

import { PERSON, SITE_URL } from "./entity";

export { SITE_URL };
export const SITE_NAME = PERSON.name;
export const DEFAULT_OG_IMAGE = PERSON.image.url;

export interface PageSeo {
  title: string;
  description: string;
  /** Short label used in llms.txt and breadcrumbs. */
  label: string;
}

export const PAGE_SEO: Record<string, PageSeo> = {
  "/": {
    label: "Home",
    title: "Muhammad Umer Iqbal | AI Engineer & AI Automation Engineer",
    description:
      "Muhammad Umer Iqbal is an AI Engineer in Lahore, Pakistan, building AI agents, chatbots, workflow automation and full-stack web apps with Python and React.",
  },
  "/experience": {
    label: "Experience",
    title: "Experience | Muhammad Umer Iqbal",
    description:
      "Experience of Muhammad Umer Iqbal, AI Engineer: AI automation and full-stack platforms in production, plus generative AI and web development internships.",
  },
  "/skills": {
    label: "Skills",
    title: "Skills | Muhammad Umer Iqbal",
    description:
      "Technical skills of Muhammad Umer Iqbal — Python, LangChain, TensorFlow, Hugging Face, n8n, Voiceflow, Power BI, React, and C# for AI and web engineering.",
  },
  "/education": {
    label: "Education",
    title: "Education | Muhammad Umer Iqbal",
    description:
      "Education of Muhammad Umer Iqbal — BS Gaming & Multimedia at The Superior University, Lahore: programming, algorithms, graphics and software engineering.",
  },
  "/certifications": {
    label: "Certifications",
    title: "Certifications | Muhammad Umer Iqbal",
    description:
      "AI and software engineering certifications of Muhammad Umer Iqbal: Huawei HCCDA-AI, LangGraph Essentials, n8n AI agents and HackerRank Software Engineer.",
  },
  "/projects": {
    label: "Projects",
    title: "Projects | Muhammad Umer Iqbal",
    description:
      "Selected projects by Muhammad Umer Iqbal — AI agents, chatbots, automation pipelines, data dashboards, and production web applications.",
  },
  "/contact": {
    label: "Contact",
    title: "Contact | Muhammad Umer Iqbal",
    description:
      "Contact Muhammad Umer Iqbal, AI Engineer in Lahore, Pakistan, about AI agents, automation, chatbots, and web or desktop application projects.",
  },
};
