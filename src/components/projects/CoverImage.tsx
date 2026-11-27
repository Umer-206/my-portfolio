import { useState } from "react";
import type { Project } from "./projects.data";

/** Cover image over a tonal gradient; shows the project icon if the image is missing. */
export const CoverImage = ({ project, className }: { project: Project; className: string }) => {
  // Remember which source failed, so a changed path is retried automatically.
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = project.image && failedSrc !== project.image;

  return (
    <div className={`relative overflow-hidden bg-surface-container-highest ${className}`}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #e9e8e9 0%, #f5f3f4 45%, #d9e2ff 120%), radial-gradient(circle at 25% 20%, rgba(9,76,178,0.18), transparent 55%)",
          backgroundBlendMode: "multiply",
        }}
      />
      {showImage ? (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          onError={() => setFailedSrc(project.image)}
          className="relative object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-primary/60">
          <span className="material-symbols-outlined" style={{ fontSize: "3.5rem" }}>
            {project.icon}
          </span>
        </div>
      )}
      {project.featured && (
        <div className="absolute top-4 left-4">
          <span className="bg-surface-container-lowest/90 backdrop-blur-sm text-tertiary px-3 py-1 rounded-sm text-xs font-label uppercase tracking-wider font-semibold shadow-sm">
            Featured
          </span>
        </div>
      )}
    </div>
  );
};
