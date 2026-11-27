import { Link } from "react-router-dom";

const footerLinks = [
  { name: "GitHub", href: "https://github.com/Umer-206" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-umer-iqbal-b73768185/",
  },
  { name: "Contact", href: "/contact" },
  { name: "Download CV", href: "/Umer_Iqbal_AI_Engineer_CV.pdf" },
];

export const Footer = () => {
  return (
    <footer className="w-full mt-auto bg-inverse-surface">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-12 page-shell">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-headline text-lg font-semibold text-tertiary">
            Muhammad Umer Iqbal
          </span>
          {/* The year is baked in at build time; it may differ by one after New Year until the next deploy. */}
          <span className="font-body text-sm text-inverse-on-surface/70" suppressHydrationWarning>
            © {new Date().getFullYear()} Muhammad Umer Iqbal. All rights reserved.
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-body text-sm">
          {footerLinks.map((link) => {
            const className =
              "text-inverse-on-surface/70 hover:text-tertiary-fixed hover:underline decoration-tertiary decoration-2 underline-offset-4 transition-colors";

            // Files are downloaded directly; only page paths go through the router.
            const isFile = link.href.endsWith(".pdf");

            return link.href.startsWith("/") && !isFile ? (
              <Link key={link.name} to={link.href} className={className}>
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                download={isFile}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={className}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};
