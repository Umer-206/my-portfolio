import type { ReactNode } from "react";

interface Props {
  period: string;
  title: string;
  institution: string;
  icon: string;
  cgpa: string;
  stats: { value: string; label: string }[];
  description: string;
  focusAreas: string[];
  /** Coursework section shown at the bottom of the card. */
  children: ReactNode;
}

/** Full-width card for a university degree: result, summary and coursework. */
export const DegreeCard = ({
  period,
  title,
  institution,
  icon,
  cgpa,
  stats,
  description,
  focusAreas,
  children,
}: Props) => (
  <article className="md:col-span-12 bg-surface-container-low rounded-3xl p-6 sm:p-10 md:p-14 relative overflow-hidden group hover:bg-surface-container transition-all duration-500 ease-out ghost-border">
    <div className="absolute -right-24 -top-24 w-64 h-64 bg-primary-fixed-dim/20 rounded-full blur-3xl group-hover:bg-primary-fixed-dim/30 transition-all duration-700 pointer-events-none" />

    <div className="relative z-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <span className="font-label text-sm uppercase tracking-wider text-on-surface-variant bg-surface-container-highest px-3 py-1 rounded-full mb-4 inline-block">
            {period}
          </span>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-2">
            {title}
          </h2>
          <p className="font-body text-lg text-primary font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">{icon}</span>
            {institution}
          </p>
        </div>

        <div className="flex-shrink-0 bg-surface-container-lowest rounded-2xl p-6 text-center ghost-border self-start md:self-auto transform group-hover:-rotate-2 transition-transform duration-300">
          <span className="block font-label text-xs uppercase tracking-widest text-on-surface-variant mb-1">
            CGPA
          </span>
          <span className="block font-headline text-4xl font-bold text-tertiary tabular-nums">
            {cgpa}
          </span>
          <span className="block mt-1 font-label text-xs text-on-surface-variant">out of 4.00</span>
        </div>
      </div>

      <dl className="mb-10 grid grid-cols-3 divide-x divide-outline-variant/30 rounded-2xl bg-surface-container-lowest py-5 ghost-border">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse px-2 text-center">
            <dt className="mt-1 font-label text-[0.625rem] sm:text-xs uppercase sm:tracking-widest text-on-surface-variant">
              {stat.label}
            </dt>
            <dd className="font-headline text-2xl md:text-3xl font-bold text-primary tabular-nums">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="text-on-surface-variant xl:grid xl:grid-cols-2 xl:gap-16">
        <p className="font-body text-lg leading-relaxed mb-6">{description}</p>
        <div className="mt-8 pt-8 border-t border-outline-variant/20 xl:mt-0 xl:pt-0 xl:border-t-0">
          <h3 className="font-label text-sm uppercase tracking-widest text-on-surface font-semibold mb-4">
            Core Focus Areas
          </h3>
          <div className="flex flex-wrap gap-3">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="bg-surface-container-lowest px-4 py-2 rounded-xl text-sm font-body text-on-surface ghost-border"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 pt-10 border-t border-outline-variant/20">{children}</div>
    </div>
  </article>
);
