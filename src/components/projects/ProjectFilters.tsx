import { motion } from "framer-motion";
import { FILTERS, type Filter } from "./filters.data";

interface Props {
  active: Filter;
  query: string;
  /** Matches per tab for the current search. */
  counts: Record<Filter, number>;
  onSelect: (filter: Filter) => void;
  onSearch: (query: string) => void;
}

/** Category tabs with a sliding highlight, plus a search box. */
export const ProjectFilters = ({ active, query, counts, onSelect, onSearch }: Props) => (
  // Stays under the navbar while scrolling, on screens with room to spare.
  <div className="lg:sticky lg:top-[5.25rem] z-30 mb-6 flex flex-col min-[85rem]:flex-row min-[85rem]:items-center min-[85rem]:justify-between gap-2 rounded-2xl border border-outline-variant/40 bg-surface-container-lowest/85 backdrop-blur-md p-2 shadow-[0_10px_40px_-18px_rgba(27,28,29,0.25)]">
    <div
      role="group"
      aria-label="Filter projects by type"
      className="grid grid-cols-2 gap-1 sm:flex sm:flex-wrap"
    >
      {FILTERS.map(({ id, label, icon }) => {
        const isActive = id === active;

        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(id)}
            className={`relative min-w-0 first:col-span-2 sm:grow min-[85rem]:grow-0 cursor-pointer flex items-center justify-center gap-2 rounded-xl px-2 sm:px-4 py-2.5 font-label text-sm font-semibold sm:whitespace-nowrap transition-colors duration-300 ${
              isActive
                ? "text-on-primary"
                : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
            } ${!isActive && counts[id] === 0 ? "opacity-40" : ""}`}
          >
            {isActive && (
              <motion.span
                layoutId="project-filter-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-primary-container shadow-md shadow-primary/25"
              />
            )}
            <span aria-hidden="true" className="relative material-symbols-outlined text-lg max-sm:hidden!">
              {icon}
            </span>
            <span className="relative">{label}</span>
            <span
              className={`relative min-w-6 rounded-full px-1.5 py-0.5 text-[0.6875rem] leading-none tabular-nums text-center transition-colors duration-300 ${
                isActive ? "bg-white/20" : "bg-surface-container text-on-surface-variant"
              }`}
            >
              {counts[id]}
            </span>
          </button>
        );
      })}
    </div>

    <div className="relative min-[85rem]:w-72 shrink-0">
      <span
        aria-hidden="true"
        className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-on-surface-variant"
      >
        search
      </span>
      <input
        type="text"
        role="searchbox"
        value={query}
        onChange={(e) => onSearch(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && onSearch("")}
        maxLength={60}
        placeholder="Search name or technology"
        aria-label="Search projects by name or technology"
        className="w-full rounded-xl border border-transparent bg-surface-container-low py-2.5 pl-10 pr-10 font-body text-sm text-on-surface placeholder:text-on-surface-variant/70 transition-colors focus:outline-none focus:border-primary/50 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/15"
      />
      {query && (
        <button
          type="button"
          onClick={() => onSearch("")}
          aria-label="Clear search"
          className="cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
        >
          <span className="material-symbols-outlined text-base">close</span>
        </button>
      )}
    </div>
  </div>
);
