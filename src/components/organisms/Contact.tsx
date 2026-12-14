import { profile } from "../../data/portfolio";

export function Contact() {
  const { email, phone, socials } = profile;
  const github = socials.find((s) => s.label === "GitHub")?.url ?? "#";

  return (
    <section id="contacto" className="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="eyebrow contact-eyebrow">// 04 — contacto</p>
            <h1 className="contact-title">¿Construimos algo claro y rápido?</h1>
            <p className="contact-sub">
              Escríbeme si necesitas una interfaz clara, rápida y mantenible para tu producto o negocio.
              Respondo y te cuento cómo lo abordaría.
            </p>
          </div>

          <div className="contact-pane">
            <div className="pane-bar">
              <span className="pane-path">~/contacto</span>
              <svg width={14} height={14} viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="var(--text-muted)" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polyline points="22,6 12,13 2,6" stroke="var(--text-muted)" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }} aria-hidden="true" />
            </div>
            <div className="pane-body">
              <div className="pane-field">
                <span className="pane-label">email</span>
                <span className="pane-value">{email}</span>
              </div>
              <div className="pane-field">
                <span className="pane-label">teléfono</span>
                <span className="pane-value">{phone}</span>
              </div>
              <div className="pane-field">
                <span className="pane-label">github</span>
                <span className="pane-value">{github.replace("https://", "")}</span>
              </div>
              <a href={`mailto:${email}`} className="pane-cta">
                Escribir un correo
                <svg width={15} height={15} viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: `<path d="M17 15l-5-5m0 0l5 5M12 3v12m6-6H6" stroke="var(--accent-contrast)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
