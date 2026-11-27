import { useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ProjectCarousel } from "./ProjectCarousel";
import { PROJECTS, type Project } from "./projects.data";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2 className="font-headline text-2xl font-semibold mb-4 text-on-surface">{title}</h2>
    <div className="font-body text-on-surface-variant leading-relaxed">{children}</div>
  </section>
);

/** Full, uncropped image. Disappears if the file is missing. */
const Shot = ({ src, alt }: { src: string; alt: string }) => {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <a
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/40 shadow-sm"
    >
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="w-full max-h-[36rem] object-contain"
      />
    </a>
  );
};

export const ProjectDetailView = ({ project }: { project: Project }) => {
  const { state } = useLocation();
  // Return to the same filter the visitor came from.
  const fromSearch: string = state?.fromSearch ?? "";

  // Start the carousel with the project after this one.
  const index = PROJECTS.indexOf(project);
  const others = [...PROJECTS.slice(index + 1), ...PROJECTS.slice(0, index)];

  return (
    <article>
      <Link
        to={`/projects${fromSearch}`}
        className="inline-flex items-center gap-2 mb-8 font-label text-sm uppercase tracking-wide font-semibold text-primary hover:text-primary-container"
      >
        <span className="material-symbols-outlined text-sm">arrow_back</span>
        All projects
      </Link>

      <header className="mb-10">
        <p className="font-label text-xs uppercase tracking-widest text-tertiary mb-3">
          {project.categories.join(" · ")}
        </p>
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-5 text-on-surface leading-tight tracking-tight">
          {project.title}
        </h1>
        <p className="font-body text-lg text-on-surface-variant leading-relaxed font-light">
          {project.summary}
        </p>
        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-sm font-label text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            {project.link.label}
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        )}
      </header>

      <div className="grid gap-12 xl:grid-cols-2 xl:items-start">
      <div>
        {project.image && <Shot key={project.slug} src={project.image} alt={project.title} />}

        {project.stats && (
        <dl className="mt-10 grid grid-cols-3 divide-x divide-outline-variant/30 rounded-xl bg-surface-container-low py-6">
            {project.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-3 text-center">
              <dt className="mt-2 font-label text-xs uppercase tracking-wider text-on-surface-variant">
                {s.label}
              </dt>
              <dd className="font-headline text-2xl md:text-3xl font-bold text-primary tabular-nums">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      </div>

      <div className="grid gap-10">
        <Section title="Overview">
          <p>{project.description}</p>
        </Section>
        {project.problem && (
          <Section title="The problem">
            <p>{project.problem}</p>
          </Section>
        )}
        {project.role && (
          <Section title="My role">
            <p>{project.role}</p>
          </Section>
        )}
        {project.background && (
          <Section title="Background">
            <p>{project.background}</p>
          </Section>
        )}
        {project.highlights && (
          <Section title="Highlights">
            <ul className="space-y-3">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="material-symbols-outlined text-primary text-xl shrink-0">
                    check_circle
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Section>
        )}
        <Section title="Built with">
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="text-sm font-label px-4 py-1.5 bg-surface-container text-on-surface-variant rounded-full"
              >
                {t}
              </li>
            ))}
          </ul>
        </Section>
        {project.screenshots && (
          <Section title="Screenshots">
            <div className="grid gap-6">
              {project.screenshots.map((src, i) => (
                <Shot key={src} src={src} alt={`${project.title} screenshot ${i + 1}`} />
              ))}
            </div>
          </Section>
        )}
      </div>

      </div>

      <ProjectCarousel
        key={project.slug}
        title="More Projects"
        projects={others}
        fromSearch={fromSearch}
        className="mt-16 pt-10 border-t border-outline-variant/30"
      />
    </article>
  );
};
