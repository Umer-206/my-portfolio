import { useParams } from "react-router-dom";
import { ProjectDetailView } from "../components/projects/ProjectDetailView";
import { PROJECTS } from "../components/projects/projects.data";
import { NotFound } from "./NotFound";

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  // A real 404 (not a redirect), so the URL is never indexed as a duplicate.
  if (!project) return <NotFound />;

  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <ProjectDetailView project={project} />
    </main>
  );
};
