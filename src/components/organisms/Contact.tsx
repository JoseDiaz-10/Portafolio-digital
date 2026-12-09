import { profile } from "../../data/portfolio";

export function Contact() {
  return (
    <footer id="contacto" className="contact-section">
      <div className="site-shell">
        <div className="contact-topline">
          <span className="eyebrow">
            <span className="eyebrow-index">04</span> Contacto
          </span>
          <span className="contact-location">{profile.location}</span>
        </div>

        <h2 className="contact-title">
          ¿Lo hacemos
          <em>realidad?</em>
        </h2>

        <div className="contact-links">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {profile.shortName} · Hecho con criterio
            en Zulia, VE
          </p>
          <ul className="footer-socials">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a href={social.url} target="_blank" rel="noreferrer">
                  {social.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a href="#inicio">Volver arriba ↑</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
