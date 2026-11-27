import { Link } from "react-router-dom";

export const ContactCta = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-inverse-surface px-6 py-14 md:px-14 md:py-20">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary-container/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-tertiary-container/20 blur-3xl" />

      <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-4 font-label text-xs font-semibold uppercase tracking-widest text-tertiary-fixed-dim">
            Let&rsquo;s work together
          </p>
          <h2 className="mb-4 font-headline text-3xl md:text-4xl font-bold leading-tight text-inverse-on-surface">
            Have a project in mind?
          </h2>
          <p className="font-body text-lg leading-relaxed text-inverse-on-surface/70">
            AI agents, automation, web platforms or desktop software: tell me what you want to
            build.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-primary to-primary-container px-8 py-3 font-label text-sm uppercase tracking-widest text-on-primary transition-opacity hover:opacity-90"
          >
            Contact Me
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
          <a
            href="/Umer_Iqbal_AI_Engineer_CV.pdf"
            download
            className="inline-flex items-center gap-2 rounded-sm border border-inverse-on-surface/30 px-8 py-3 font-label text-sm uppercase tracking-widest text-inverse-on-surface transition-colors hover:border-tertiary-fixed-dim hover:text-tertiary-fixed-dim"
          >
            Download CV
            <span className="material-symbols-outlined text-base">download</span>
          </a>
        </div>
      </div>
    </section>
  );
};
