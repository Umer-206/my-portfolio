import { Link } from "react-router-dom";
import { ProjectCarousel } from "../projects/ProjectCarousel";
import { PROJECTS } from "../projects/projects.data";

export const HomeProjects = () => {
  return (
    <ProjectCarousel
      title="Selected Projects"
      projects={PROJECTS}
      className="mb-32"
      footer={
        <div className="mt-8 text-center">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 font-label text-sm font-semibold uppercase tracking-widest text-tertiary hover:text-on-tertiary-fixed-variant"
          >
            View all {PROJECTS.length} projects
            <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </Link>
        </div>
      }
    />
  );
};
