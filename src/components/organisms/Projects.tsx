import { projects } from "../../data/portfolio";
import { Reveal } from "../atoms/Reveal";
import { ProjectCard } from "../molecules/ProjectCard";

export function Projects() {
  return (
    <section id="trabajo" className="section projects-section">
      <div className="site-shell">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-index">01</span> Proyectos
              </span>
              <h2 className="section-title">
                Cosas que <em>he construido</em>
              </h2>
            </div>
            <p className="section-aside">
              Ideas llevadas a producto: soluciones prácticas, interfaces
              claras y atención a cada detalle.
            </p>
          </div>
        </Reveal>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 70}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
