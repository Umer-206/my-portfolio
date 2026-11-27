import { Link, useLocation } from "react-router-dom";
import { CoverImage } from "./CoverImage";
import type { Project } from "./projects.data";

const cardBase =
  "group flex bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/40 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:bg-surface-container";

const linkClass =
  "group/link inline-flex items-center gap-2 font-label text-sm uppercase tracking-wide font-semibold transition-colors";

/** Title, description, results, tags and links: shared by every card layout. */
const CardText = ({ project, titleSize }: { project: Project; titleSize: string }) => {
  const { search } = useLocation();
  const detail = { to: `/projects/${project.slug}`, state: { fromSearch: search } };

  return (
    <>
      <h2
        className={`font-headline font-bold mb-3 text-on-surface transition-colors group-hover:text-primary ${titleSize}`}
      >
        <Link {...detail}>{project.title}</Link>
      </h2>
      <p
        className={`font-body text-on-surface-variant leading-relaxed mb-6 flex-grow ${
          project.variant === "feature" ? "" : "text-sm"
        }`}
      >
        {project.description}
      </p>
      {project.stats && (
        <div className="mb-6 grid grid-cols-3 divide-x divide-outline-variant/30 rounded-lg bg-surface-container/60 py-3">
          {project.stats.map((s) => (
            <div key={s.label} className="px-2 text-center">
              <div className="font-headline text-lg font-bold leading-none text-primary tabular-nums">
                {s.value}
              </div>
              <div className="mt-1 font-label text-[10px] uppercase tracking-wider text-on-surface-variant">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs font-label px-3 py-1 bg-surface-container text-on-surface-variant rounded-full transition-colors group-hover:bg-surface-container-high"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link {...detail} className={`${linkClass} text-tertiary hover:text-on-tertiary-fixed-variant`}>
          View details
        </Link>
        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} text-primary hover:text-primary-container`}
          >
            {project.link.label}
            <span className="material-symbols-outlined text-sm transition-transform group-hover/link:translate-x-1">
              arrow_forward
            </span>
          </a>
        )}
      </div>
    </>
  );
};

export const ProjectCard = ({ project }: { project: Project }) => {
  if (project.variant === "wide") {
    return (
      <article className={`${cardBase} flex-col md:flex-row`}>
        <CoverImage
          project={project}
          className="aspect-[16/9] md:aspect-auto md:h-auto md:w-2/5 shrink-0"
        />
        <div className="p-8 md:w-3/5 flex flex-col flex-grow justify-center">
          <CardText project={project} titleSize="text-2xl" />
        </div>
      </article>
    );
  }

  const isFeature = project.variant === "feature";
  const titleSize = isFeature ? "text-3xl" : project.variant === "media" ? "text-2xl" : "text-xl";

  return (
    <article className={`${cardBase} flex-col`}>
      {/* A fixed 16:9 frame keeps vertical covers from stretching a small card. */}
      <CoverImage
        project={project}
        className="aspect-[16/9] w-full [&>img]:absolute [&>img]:inset-0 [&>img]:object-top"
      />
      <div className="p-8 flex flex-col flex-grow">
        <CardText project={project} titleSize={titleSize} />
      </div>
    </article>
  );
};
