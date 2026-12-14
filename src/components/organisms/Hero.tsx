import { profile } from "../../data/portfolio";

const icon = (name: string, size = 16, color = "currentColor") => {
  const icons: Record<string, string> = {
    "arrow-down": `<path d="M12 19V5l7 7-7 7" stroke="${color}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    "mail": `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="${color}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polyline points="22,6 12,13 2,6" stroke="${color}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    "arrow-up-right": `<path d="M17 15l-5-5m0 0l5 5M12 3v12m6-6H6" stroke="${color}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    check: `<polyline points="20 6 9 17 4 12" stroke="${color}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    "square-terminal": `<path d="M14 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" stroke="${color}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polyline points="2 10 22 10" stroke="${color}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polyline points="12 2 12 22" stroke="${color}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      dangerouslySetInnerHTML={{ __html: icons[name] || "" }}
      aria-hidden="true"
    />
  );
};

const SvgIcon = ({ name, size = 16, color = "currentColor" }: { name: string; size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: icon(name, size, color) }} aria-hidden="true" />
);

export function Hero() {
  const { email } = profile;

  return (
    <header className="hero" id="inicio">
      <nav className="site-nav">
        <div className="site-nav-inner container">
          <div className="nav-brand">
            <SvgIcon name="square-terminal" size={14} color="var(--accent)" />
            <span className="nav-brand-prompt">$</span>{" "}
            <span>jose.sánchez</span>
          </div>
          <div className="nav-links">
            <a className="nav-link" href="#trabajo">Proyectos</a>
            <a className="nav-link" href="#experiencia">Experiencia</a>
            <a className="nav-link" href="#habilidades">Habilidades</a>
          </div>
          <a className="nav-cta" href={`mailto:${email}`}>
            Hablemos <SvgIcon name="arrow-up-right" size={16} color="var(--accent-contrast)" />
          </a>
        </div>
      </nav>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="dot"></span> // desarrollador frontend · disponible para proyectos
          </p>
          <h1 className="hero-title">Interfaces claras,
código con intención.</h1>
          <p className="hero-sub">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-accent" href="#trabajo">
              Ver proyectos <SvgIcon name="arrow-down" size={16} color="var(--accent-contrast)" />
            </a>
            <a className="btn btn-outline" href={`mailto:${email}`}>
              Hablemos <SvgIcon name="mail" size={16} color="currentColor" />
            </a>
          </div>
          <p className="hero-stack mono">
            react · typescript · tailwind css · node.js · sql
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-glow" aria-hidden="true" />
          <div className="terminal">
            <div className="term-bar">
              <div className="term-path">
                <SvgIcon name="square-terminal" size={14} color="var(--text-muted)" />
                <span>~/jose · perfil.ts</span>
              </div>
              <span className="term-lang">typescript</span>
            </div>
            <div className="term-body">
              <div className="code-row code-prompt">
                <span className="accent-text">$</span><span className="txt">cat perfil.ts</span>
              </div>
              <div className="code-row">
                <span className="kw">const</span><span className="fn">jose</span><span className="txt">{": Dev = {"}</span>
              </div>
              <div className="code-row indented">
                <span className="fn">nombre:</span><span className="str">"Jose Sánchez",</span>
              </div>
              <div className="code-row indented">
                <span className="fn">rol:</span><span className="str">"Frontend Developer",</span>
              </div>
              <div className="code-row indented">
                <span className="fn">stack:</span><span className="str">["React", "TypeScript"],</span>
              </div>
              <div className="code-row indented">
                <span className="fn">enfoque:</span><span className="str">"código con intención",</span>
              </div>
              <div className="code-row"><span className="txt">{"};"}</span></div>
              <div className="code-row code-output">
                <SvgIcon name="check" size={15} color="var(--accent)" />
                <span className="accent-text">4 proyectos en producción</span>
              </div>
              <p className="code-note">// abierto a roles y proyectos freelance</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
