import { experience, profile } from "../../data/portfolio";
import { Reveal } from "../atoms/Reveal";

export function Experience() {
  return (
    <section id="sobre-mi" className="section about-section">
      <div className="site-shell about-layout">
        <div className="about-intro">
          <Reveal>
            <div>
              <span className="eyebrow">
                <span className="eyebrow-index">02</span> Sobre mí
              </span>
              <h2 className="section-title">
                Código con <em>perspectiva</em>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <p className="about-lead">
                Soy {profile.firstName}, {profile.role.toLowerCase()} y estudiante de{" "}
                <mark>Técnico en Informática</mark>.
              </p>
              <p className="about-detail">
                Me gusta convertir problemas cotidianos en experiencias
                digitales sencillas. Combino curiosidad, criterio técnico y
                atención al detalle para crear interfaces que se sienten
                naturales desde el primer uso.
              </p>
              <p className="about-note">cada interfaz empieza con una pregunta</p>
            </div>
          </Reveal>
        </div>

        <div className="about-experience">
          <span className="eyebrow experience-label">Trayectoria</span>
          <div className="experience-list">
            {experience.map((entry, index) => (
              <Reveal key={entry.role} delay={index * 90}>
                <article className="experience-item">
                  <div className="experience-top">
                    <span className="experience-period">
                      {entry.period ?? "Por proyecto"}
                    </span>
                    <span className="experience-company">{entry.company}</span>
                  </div>
                  <h3>{entry.role}</h3>
                  <p>{entry.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
