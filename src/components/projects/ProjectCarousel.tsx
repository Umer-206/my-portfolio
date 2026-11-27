import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { CoverImage } from "./CoverImage";
import type { Project } from "./projects.data";

const INTERVAL_MS = 3000;

const buttonClass =
  "cursor-pointer w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant/60 text-on-surface-variant transition-colors hover:bg-tertiary hover:border-tertiary hover:text-on-tertiary";

interface Props {
  title: string;
  projects: Project[];
  /** Filter to restore when the visitor returns to the projects page. */
  fromSearch?: string;
  /** Optional link shown under the cards. */
  footer?: ReactNode;
  className?: string;
}

/** Auto-rotating row of small cards linking to project pages. */
export const ProjectCarousel = ({
  title,
  projects,
  fromSearch = "",
  footer,
  className = "",
}: Props) => {
  const track = useRef<HTMLUListElement>(null);
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const playing = !reducedMotion && !stopped && !hovered && !focused;

  /** Moves one card left or right, wrapping around at either end. */
  const move = useCallback(
    (direction: 1 | -1) => {
      const el = track.current;
      if (!el || el.children.length < 2) return;
      const [first, second] = el.children as unknown as HTMLElement[];
      const step = second.offsetLeft - first.offsetLeft;
      const end = el.scrollWidth - el.clientWidth;

      let left = el.scrollLeft + direction * step;
      if (direction === 1 && el.scrollLeft >= end - 2) left = 0;
      if (direction === -1 && el.scrollLeft <= 2) left = end;
      el.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion],
  );

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => move(1), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [playing, move]);

  return (
    <section aria-label={title} className={className}>
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="font-headline text-2xl font-semibold text-on-surface">{title}</h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous project"
            className={buttonClass}
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setStopped(!stopped)}
              aria-label={stopped ? "Start rotation" : "Pause rotation"}
              className={buttonClass}
            >
              <span className="material-symbols-outlined text-xl">
                {stopped ? "play_arrow" : "pause"}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next project"
            className={buttonClass}
          >
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Rotation waits while a visitor is pointing at, touching or tabbing through the cards. */}
      <ul
        ref={track}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerCancel={() => setHovered(false)}
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
        className="relative flex gap-6 overflow-x-auto snap-x snap-mandatory py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <li
            key={project.slug}
            className="snap-start shrink-0 basis-[78%] sm:basis-[calc((100%-1.5rem)/2)] md:basis-[calc((100%-3rem)/3)] xl:basis-[calc((100%-4.5rem)/4)]"
          >
            <Link
              to={`/projects/${project.slug}`}
              state={{ fromSearch }}
              className="group flex flex-col h-full bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/40 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:border-tertiary/50"
            >
              {/* Fixed 16:9 frame, so vertical covers don't stretch the small cards. */}
              <CoverImage
                project={{ ...project, featured: false }}
                className="aspect-[16/9] w-full [&>img]:absolute [&>img]:inset-0 [&>img]:object-top"
              />
              <div className="p-5 flex flex-col flex-grow">
                <p className="font-label text-[10px] uppercase tracking-widest text-tertiary mb-2">
                  {project.categories.join(" · ")}
                </p>
                <h3 className="font-headline text-base font-bold leading-snug text-on-surface line-clamp-2 transition-colors group-hover:text-primary">
                  {project.title}
                </h3>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {footer}
    </section>
  );
};
