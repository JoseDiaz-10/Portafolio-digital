import { profile } from "../../data/portfolio";
import { Marquee } from "../atoms/Marquee";

const navItems = [
  { label: "Proyectos", href: "#trabajo" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Habilidades", href: "#habilidades" },
];

const marqueeItems = [
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "SQL",
  "Interfaces adaptables",
  "Atención al detalle",
];

export function Hero() {
  const initials = `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase();

  return (
    <header className="hero" id="inicio">
      <nav className="site-nav" aria-label="Navegación principal">
        <div className="site-nav-inner">
          <a className="brand" href="#inicio" aria-label={`${profile.shortName}, inicio`}>
            <span className="brand-mark" aria-hidden="true">{initials}</span>
            <span>{profile.shortName}</span>
          </a>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.href}>
                <a className="nav-link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a className="nav-contact" href="#contacto">
                Contacto
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <div className="site-shell hero-inner">
        <div className="hero-kicker">
          <span className="status">
            <span className="status-dot" aria-hidden="true" />
            Disponible para proyectos
          </span>
          <span className="hero-kicker-meta">
            {profile.location} — Portafolio {new Date().getFullYear()}
          </span>
        </div>

        <div className="hero-title-wrap">
          <h1 className="hero-title">
            <span className="hero-title-line">{profile.firstName}</span>
            <span className="hero-title-line hero-title-line--outline">
              {profile.lastName}
              <em className="hero-title-star" aria-hidden="true">✳</em>
            </span>
          </h1>

          <div className="badge-spin" aria-hidden="true">
            <svg className="badge-spin-ring" viewBox="0 0 120 120">
              <defs>
                <path
                  id="badge-circle"
                  d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text>
                <textPath href="#badge-circle">
                  código con intención · código con intención ·
                </textPath>
              </text>
            </svg>
            <span className="badge-spin-core">✳</span>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-copy">
            <p className="hero-role">{profile.role}</p>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#trabajo">
                Ver proyectos
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
              <a className="btn btn-quiet" href={`mailto:${profile.email}`}>
                Hablemos
              </a>
            </div>
          </div>

          <dl className="hero-card">
            <div className="hero-card-head">
              <span>Ficha rápida</span>
              <span className="hero-card-stamp">✳ activo</span>
            </div>
            <div className="hero-card-row">
              <dt>Rol</dt>
              <dd className="hero-card-accent">{profile.role}</dd>
            </div>
            <div className="hero-card-row">
              <dt>Base</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="hero-card-row">
              <dt>Enfoque</dt>
              <dd>Interfaces claras, adaptables y reutilizables</dd>
            </div>
            <div className="hero-card-row">
              <dt>Contacto</dt>
              <dd>{profile.email}</dd>
            </div>
          </dl>
        </div>
      </div>

      <Marquee items={marqueeItems} />
    </header>
  );
}
