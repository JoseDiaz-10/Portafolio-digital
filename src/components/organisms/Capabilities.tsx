import { capabilities, education, languages } from "../../data/portfolio";
import { Reveal } from "../atoms/Reveal";

export function Capabilities() {
  return (
    <section className="skills-section" id="habilidades">
      <div className="site-shell">
        <Reveal>
          <div className="skills-head">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-index">03</span> Herramientas
              </span>
              <h2 className="section-title">
                Curioso por <em>naturaleza</em>
              </h2>
            </div>
            <p className="skills-intro">
              Herramientas que uso para pensar, construir y pulir experiencias
              digitales de principio a fin.
            </p>
          </div>
        </Reveal>

        <div className="skill-groups">
          {capabilities.map((group, index) => (
            <Reveal key={group.area} delay={index * 70}>
              <div className="skill-group">
                <h3>{group.area}</h3>
                <ul className="skill-pills">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <Reveal delay={capabilities.length * 70}>
            <div className="skill-group">
              <h3>Idiomas</h3>
              <ul className="skill-pills">
                {languages.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {education.map((entry) => (
          <Reveal key={entry.title}>
            <div className="education-row">
              <strong>{entry.title}</strong>
              <span>{entry.detail}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
