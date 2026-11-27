import { Navigate, useParams } from "react-router-dom";
import { ProjectDetailView } from "../components/projects/ProjectDetailView";
import { PROJECTS } from "../components/projects/projects.data";

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <ProjectDetailView project={project} />
    </main>
  );
};
