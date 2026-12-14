import { projects } from "../../data/portfolio";

export function Projects() {
  return (
    <section id="trabajo" className="projects">
      <div className="container">
        <div className="projects-head">
          <div>
            <p className="eyebrow projects-eyebrow">// 01 — proyectos seleccionados</p>
            <h2 className="projects-title">Trabajo seleccionado</h2>
          </div>
          <p className="projects-count">4 proyectos · 2024 — 2026</p>
        </div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <div key={project.title} className="project-row">
              <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
              </div>
              <span className="project-arrow">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
