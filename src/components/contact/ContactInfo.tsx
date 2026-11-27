const CHANNELS = [
  {
    label: "LinkedIn",
    detail: "Connect or send a direct message",
    icon: "forum",
    href: "https://www.linkedin.com/in/muhammad-umer-iqbal-b73768185/",
  },
  {
    label: "GitHub",
    detail: "Browse my code and projects",
    icon: "code",
    href: "https://github.com/Umer-206",
  },
  {
    label: "Resume",
    detail: "Download my CV (PDF)",
    icon: "download",
    href: "/Umer_Iqbal_AI_Engineer_CV.pdf",
  },
];

export const ContactInfo = () => {
  return (
    <aside className="relative order-last lg:order-first flex flex-col gap-12 overflow-hidden bg-inverse-surface p-8 sm:p-10 lg:p-12">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary-container/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-tertiary-container/20 blur-3xl" />

      <div className="relative">
        <p className="mb-4 font-label text-xs font-semibold uppercase tracking-widest text-tertiary-fixed-dim">
          Let&rsquo;s work together
        </p>
        <h2 className="mb-4 font-headline text-3xl font-bold leading-tight text-inverse-on-surface">
          Have a project in mind?
        </h2>
        <p className="font-body leading-relaxed text-inverse-on-surface/70">
          AI agents, automation, web platforms or desktop software: tell me what you want to build.
        </p>
      </div>

      <ul className="relative grid gap-3">
        {CHANNELS.map((channel) => {
          const isFile = channel.href.endsWith(".pdf");
          return (
            <li key={channel.label}>
              <a
                href={channel.href}
                download={isFile}
                target={isFile ? undefined : "_blank"}
                rel={isFile ? undefined : "noopener noreferrer"}
                className="group flex items-center gap-4 rounded-xl border border-inverse-on-surface/10 bg-inverse-on-surface/5 p-4 transition-all hover:border-tertiary-fixed-dim/50 hover:bg-inverse-on-surface/10"
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-inverse-on-surface/10 text-tertiary-fixed-dim"
                >
                  <span className="material-symbols-outlined">{channel.icon}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-label text-sm font-semibold uppercase tracking-wider text-inverse-on-surface">
                    {channel.label}
                  </span>
                  <span className="block font-body text-sm text-inverse-on-surface/60">
                    {channel.detail}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-lg text-inverse-on-surface/50 transition-all group-hover:translate-x-1 group-hover:text-tertiary-fixed-dim"
                >
                  arrow_forward
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};
