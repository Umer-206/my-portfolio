import { Link } from "react-router-dom";
import { DrawUnderline } from "../components/common/DrawUnderline";

/**
 * Shown for any unknown URL, including unknown project slugs. The build
 * pre-renders it as 404.html, which the host serves with a 404 status;
 * routes.ts marks these URLs noindex.
 */
export const NotFound = () => {
  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <header className="mb-12 text-center max-w-3xl mx-auto">
        <p className="font-label text-sm uppercase tracking-widest text-tertiary mb-4">Error 404</p>
        <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6 text-on-surface leading-tight tracking-tight">
          Page not <DrawUnderline className="text-primary">found</DrawUnderline>
        </h1>
        <p className="font-body text-lg md:text-xl text-on-surface-variant leading-relaxed font-light">
          This page doesn&rsquo;t exist or has moved. You can find Muhammad Umer Iqbal&rsquo;s work
          and background from the links below.
        </p>
      </header>

      <div className="flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-3 rounded-sm font-label uppercase tracking-widest text-sm hover:opacity-90 transition-opacity"
        >
          Home
        </Link>
        <Link
          to="/projects"
          className="bg-surface-container-high text-primary px-8 py-3 rounded-sm font-label uppercase tracking-widest text-sm hover:bg-surface-container transition-colors"
        >
          Projects
        </Link>
        <Link
          to="/contact"
          className="bg-surface-container-high text-primary px-8 py-3 rounded-sm font-label uppercase tracking-widest text-sm hover:bg-surface-container transition-colors"
        >
          Contact
        </Link>
      </div>
    </main>
  );
};
