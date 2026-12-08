import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { scrollToSection } from '../../utils/scrollUtils';
import { NAV_ITEMS } from '../Navbar/Navbar';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo-row">
              <span className="navbar__logo" aria-hidden="true">
                {personalInfo.brandLogo ? (
                  <img
                    src={personalInfo.brandLogo}
                    alt=""
                    className="navbar__logo-img"
                  />
                ) : (
                  personalInfo.initials
                )}
              </span>
              <span>{personalInfo.fullName}</span>
            </div>
            <p className="footer__desc">
              {personalInfo.headline}. Built with ReactJS, clean CSS architecture, and attention to
              accessibility and performance.
            </p>
            <p style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              <MapPin size={14} color="#22D3EE" />
              {personalInfo.location}
            </p>
          </div>

          <div>
            <h3 className="footer__col-title">Navigation</h3>
            <ul className="footer__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="footer__link"
                    onClick={() => scrollToSection(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Connect</h3>
            <div className="footer__socials">
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-icon"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-icon"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.social.mailto}
                className="hero__social-icon"
                aria-label="Email Maitri Thakkar"
              >
                <Mail size={18} />
              </a>
            </div>
            <p style={{ marginTop: 12, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {personalInfo.social.email}
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.</p>
          <p>Press Ctrl+K for Command Palette</p>
        </div>
      </div>
    </footer>
  );
}
