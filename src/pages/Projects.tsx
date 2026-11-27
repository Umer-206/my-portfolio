import { ProjectsHeader } from "../components/projects/ProjectsHeader";
import { ProjectsGrid } from "../components/projects/ProjectsGrid";

export const Projects = () => {
  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <ProjectsHeader />
      <ProjectsGrid />
    </main>
  );
};
