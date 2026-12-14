import { profile } from "../../data/portfolio";

export function Footer() {
  const { email, location } = profile;

  return (
    <footer className="footer">
      <div className="footer-inner container">
        <span>© 2026 {profile.firstName} {profile.lastName}</span>
        <div className="footer-links">
          <a href="https://github.com/JoseDiaz-10" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={`mailto:${email}`}>Email</a>
          <span>{location}</span>
        </div>
        <span>react · typescript · tailwind</span>
      </div>
    </footer>
  );
}
