import { useCountUp } from "../../hooks/useCountUp";

interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 13, label: "Certifications Earned" },
  { value: 10, label: "Issuing Organizations" },
  { value: 10, label: "AI-Focused Credentials" },
];

const StatItem = ({ value, suffix = "", label }: Stat) => {
  const { ref, value: display } = useCountUp<HTMLDivElement>(value);

  return (
    <div ref={ref} className="min-w-0 px-2 sm:px-4 text-center">
      <span className="block font-headline text-5xl md:text-6xl font-bold text-tertiary tabular-nums leading-none mb-2">
        {display}
        {suffix}
      </span>
      <span className="block break-words font-label text-[0.625rem] sm:text-xs md:text-sm uppercase sm:tracking-widest text-on-surface-variant">
        {label}
      </span>
    </div>
  );
};

export const CertStats = () => {
  return (
    <div className="mb-16 md:mb-20 grid grid-cols-3 divide-x divide-outline-variant/30">
      {STATS.map((stat) => (
        <StatItem key={stat.label} {...stat} />
      ))}
    </div>
  );
};
