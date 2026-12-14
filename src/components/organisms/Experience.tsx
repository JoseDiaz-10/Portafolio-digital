import { experience, education } from "../../data/portfolio";

export function Experience() {
  return (
    <section id="experiencia" className="experience">
      <div className="container">
        <div className="experience-head">
          <div>
            <p className="eyebrow">// 02 — trayectoria</p>
            <h2 className="experience-title">Dónde he construido</h2>
          </div>
          <p className="experience-note">2024 — presente</p>
        </div>

        <div className="experience-panes">
          {experience.map((entry) => (
            <div key={entry.role} className="experience-pane">
              <div className="experience-top">
                <span className="experience-period">
                  {entry.period ?? entry.company === "Independiente" ? "freelance" : "independiente"}
                </span>
                <span className="experience-tag">{entry.company}</span>
              </div>
              <h3 className="experience-role">{entry.role}</h3>
              <p className="experience-body">{entry.summary}</p>
            </div>
          ))}
        </div>

        <div className="experience-education">
          <span className="experience-education-label">educación</span>
          <span className="sans">
            {education.map((e, i) => (i > 0 ? " · " : "") + e.title + " — " + e.detail)}
          </span>
        </div>
      </div>
    </section>
  );
}
