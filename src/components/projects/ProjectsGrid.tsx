import { useState } from "react";
import { useLocation, useNavigationType, useSearchParams } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters } from "./ProjectFilters";
import { filterLabel, type Filter } from "./filters.data";
import { CATEGORIES, PROJECTS, type Project } from "./projects.data";

/** True when every word of the query appears somewhere in the project. */
const matches = (project: Project, query: string) => {
  const text = [
    project.title,
    project.summary,
    project.description,
    ...project.tech,
    ...project.categories,
  ]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
};

const inFilter = (project: Project, filter: Filter) =>
  filter === "All" || project.categories.includes(filter);

const isLarge = (p: Project) => p.variant === "feature" || p.variant === "wide";

/**
 * A two-column card needs a small neighbour to complete its row. In filtered
 * results, large cards without one become small cards, so no holes appear.
 */
const balance = (projects: Project[]): Project[] => {
  let partners = projects.filter((p) => !isLarge(p)).length;
  return projects.map((p) => {
    if (!isLarge(p)) return p;
    if (partners > 0) {
      partners -= 1;
      return p;
    }
    return { ...p, variant: "compact" };
  });
};

export const ProjectsGrid = () => {
  // Filter and search live in the URL, so they survive reloads and can be shared.
  const [params, setParams] = useSearchParams();
  const requested = params.get("type")?.toLowerCase();
  const active: Filter = CATEGORIES.find((c) => c.toLowerCase() === requested) ?? "All";

  // The input keeps its own state for smooth typing, and re-reads the URL
  // after a real navigation (for example clicking "Projects" in the navbar).
  const { key } = useLocation();
  const navigationType = useNavigationType();
  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const [seenKey, setSeenKey] = useState(key);
  if (key !== seenKey) {
    setSeenKey(key);
    if (navigationType !== "REPLACE") setQuery(params.get("q") ?? "");
  }

  const update = (filter: Filter, text: string) => {
    setQuery(text);
    const next: Record<string, string> = {};
    if (filter !== "All") next.type = filter.toLowerCase();
    if (text) next.q = text;
    setParams(next, { replace: true });
  };

  const term = query.trim();
  const found = term ? PROJECTS.filter((p) => matches(p, term)) : PROJECTS;
  const results = found.filter((p) => inFilter(p, active));
  const counts = Object.fromEntries(
    (["All", ...CATEGORIES] as const).map((f) => [f, found.filter((p) => inFilter(p, f)).length]),
  ) as Record<Filter, number>;
  const isFiltered = active !== "All" || term !== "";
  const visible = isFiltered ? balance(results) : results;

  return (
    <MotionConfig reducedMotion="user">
      <ProjectFilters
        active={active}
        query={query}
        counts={counts}
        onSelect={(filter) => update(filter, query)}
        onSearch={(text) => update(active, text)}
      />

      <div className="mb-8 flex min-h-8 flex-wrap items-center justify-between gap-3 px-2">
        <p role="status" className="font-body text-sm text-on-surface-variant">
          Showing <strong className="text-on-surface tabular-nums">{visible.length}</strong> of{" "}
          <span className="tabular-nums">{PROJECTS.length}</span> projects
          {active !== "All" && <> in {filterLabel(active)}</>}
          {term && <> matching “{term}”</>}
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={() => update("All", "")}
            className="cursor-pointer inline-flex items-center gap-1 font-label text-xs font-semibold uppercase tracking-widest text-tertiary hover:text-on-tertiary-fixed-variant"
          >
            <span className="material-symbols-outlined text-base">restart_alt</span>
            Reset filters
          </button>
        )}
      </div>

      {/* Dense flow lets a later small card fill the gap beside a wide one. */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-flow-row-dense gap-8 md:gap-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.div
              key={project.slug}
              layout="position"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`flex *:w-full ${isLarge(project) ? "md:col-span-2" : ""}`}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {visible.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-dashed border-outline-variant bg-surface-container-low px-6 py-20 text-center"
        >
          <span className="material-symbols-outlined text-5xl text-tertiary">search_off</span>
          <h2 className="mt-4 font-headline text-2xl font-semibold text-on-surface">
            No projects found
          </h2>
          <p className="mt-2 font-body text-on-surface-variant">
            Try another technology or category.
          </p>
          <button
            type="button"
            onClick={() => update("All", "")}
            className="mt-6 cursor-pointer rounded-sm bg-gradient-to-r from-primary to-primary-container px-6 py-3 font-label text-sm uppercase tracking-wider text-on-primary hover:opacity-90"
          >
            Show all projects
          </button>
        </motion.div>
      )}
    </MotionConfig>
  );
};
