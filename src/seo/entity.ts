/**
 * Verified identity facts for Muhammad Umer Iqbal.
 *
 * This is the single source of truth for every crawler-facing surface: the
 * JSON-LD graph, meta tags, sitemap.xml and llms.txt are all generated from it.
 * It is shared by the browser bundle and the build (vite.config.ts), so it must
 * stay plain data — no DOM, no React, no import.meta.env.
 *
 * Rule: a fact goes here only once it is confirmed and agrees with LinkedIn,
 * GitHub and the CV. See PENDING_FACTS for what is deliberately left out.
 */

/** Canonical origin. No trailing slash, no "www". */
export const SITE_URL = "https://muhammadumeriqbal.com";

/** Stable entity identifiers. Never change these once published. */
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ALUMNI_ORG_ID = `${SITE_URL}/#org-superior-university`;

export const PERSON = {
  name: "Muhammad Umer Iqbal",
  /**
   * Spellings of the same person, for entity disambiguation. Single-word forms
   * ("Umer", "Umar") are left out: they identify no one on their own.
   */
  alternateNames: [
    "Muhammad Umar Iqbal",
    "Umer Iqbal",
    "Umar Iqbal",
    "Muhammad Umer",
    "Muhammad Umar",
  ],
  jobTitle: "AI Engineer",
  /** One factual sentence. Reused by JSON-LD, llms.txt and the bio. */
  description:
    "Muhammad Umer Iqbal is an AI Engineer and software engineer based in Lahore, Pakistan, who builds AI agents, chatbots, workflow automation and full-stack web applications.",
  image: {
    url: `${SITE_URL}/11.png`,
    width: 853,
    height: 1280,
    caption: "Muhammad Umer Iqbal, AI Engineer",
  },
  address: {
    locality: "Lahore",
    region: "Punjab",
    country: "PK",
  },
  /** Profiles that clearly identify this person and link back to this site. */
  sameAs: [
    "https://www.linkedin.com/in/muhammad-umer-iqbal-b73768185/",
    "https://github.com/Umer-206",
  ],
  /** Every topic here is backed by a project or role shown on the site. */
  knowsAbout: [
    "Artificial Intelligence",
    "AI Engineering",
    "AI Automation",
    "AI Agents",
    "Multi-Agent Systems",
    "Chatbot Development",
    "Generative AI",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "Prompt Engineering",
    "Workflow Automation",
    "n8n",
    "LangChain",
    "LangGraph",
    "Machine Learning",
    "Computer Vision",
    "Python",
    "FastAPI",
    "React",
    "Next.js",
    "PHP",
    "MySQL",
    "Full-Stack Development",
    "Software Engineering",
  ],
} as const;

/**
 * Institution only. It is the same on the site and the CV. Dates and CGPA
 * disagree between the two, so they stay out until confirmed.
 */
export const ALUMNI_OF = {
  name: "The Superior University",
  url: "https://www.superior.edu.pk/",
  locality: "Lahore",
} as const;

export const PROFILES = {
  linkedin: PERSON.sameAs[0],
  github: PERSON.sameAs[1],
} as const;

/*
 * PENDING — deliberately excluded from structured data until the owner
 * confirms them. Kept here so the gap is visible to anyone editing this file.
 *
 * - worksFor: legal employer name ("Bristol Mayer Biotech (Pvt.) Ltd." on the
 *   CV vs "Bristol Mare Biotech" on the Experience page) and start date.
 * - Education dates and CGPA (CV: BS 2021-2025, 3.3; site: Associate
 *   2021-2023 + BS 2023-2025, 3.24).
 * - Huawei / NAVTTC "AI Chatbot Developer" role (on the CV, not on the site).
 * - ICICET 2026 paper: the only evidence on file is a certificate of
 *   participation. No proceedings, DOI or ORCID record is known.
 */
