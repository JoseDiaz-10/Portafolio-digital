import type { Project } from "../../data/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="project-card">
      <div className="project-top">
        <span className="project-index">{number} / 04</span>
        <span className="project-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <span className="project-ghost" aria-hidden="true">
        {number}
      </span>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
    </article>
  );
}
