import { useEffect, useState } from "react";
import { profile } from "../../data/portfolio";

export function Nav() {
  const [prevY, setPrevY] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          setHidden(y > prevY && y > 80);
          setPrevY(y > 0 ? y : 0);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [prevY]);

  return (
    <nav className={`site-nav ${hidden ? "hidden" : ""}`} aria-label="Navegación principal">
      <div className="site-nav-inner container">
        <div className="nav-brand">
          <span className="nav-brand-prompt">$</span>{" "}
          <span>jose.sánchez</span>
        </div>
        <div className="nav-links">
          <a className="nav-link" href="#trabajo">Proyectos</a>
          <a className="nav-link" href="#experiencia">Experiencia</a>
          <a className="nav-link" href="#habilidades">Habilidades</a>
        </div>
        <a className="nav-cta" href={`mailto:${profile.email}`}>
          Hablemos
        </a>
      </div>
    </nav>
  );
}
