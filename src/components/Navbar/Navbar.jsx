import { useEffect, useState } from 'react';
import { Command, Menu, Terminal, X } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { scrollToSection } from '../../utils/scrollUtils';
import './Navbar.css';

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({ activeSection, onOpenTerminal, onOpenPalette }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 24);

      if (!mobileOpen) {
        if (currentY > lastScrollY && currentY > 140) {
          setIsHidden(true);
        } else {
          setIsHidden(false);
        }
      }

      lastScrollY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavigate = (id) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`navbar ${isScrolled ? 'is-scrolled' : ''} ${isHidden ? 'is-hidden' : ''}`}
      >
        <div className="container navbar__inner">
          <a
            href="#hero"
            className="navbar__brand"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('hero');
            }}
            aria-label="Maitri Thakkar Home"
          >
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
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="navbar__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`navbar__link ${activeSection === item.id ? 'is-active' : ''}`}
                    onClick={() => handleNavigate(item.id)}
                    aria-current={activeSection === item.id ? 'page' : undefined}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__icon-btn"
              onClick={onOpenPalette}
              aria-label="Open command palette (Ctrl+K)"
              title="Command Palette (Ctrl + K)"
            >
              <Command size={15} />
              <span className="navbar__cmd-label">Menu</span>
              <kbd className="navbar__kbd navbar__cmd-label">Ctrl+K</kbd>
            </button>

            <button
              type="button"
              className="navbar__icon-btn"
              onClick={onOpenTerminal}
              aria-label="Open interactive developer terminal"
              title="Developer Terminal"
            >
              <Terminal size={15} />
            </button>

            <ThemeToggle />

            <button
              type="button"
              className="navbar__menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mobile-drawer__link ${activeSection === item.id ? 'is-active' : ''}`}
            onClick={() => handleNavigate(item.id)}
          >
            <span>{item.label}</span>
          </button>
        ))}

        <div className="mobile-drawer__tools">
          <button
            type="button"
            className="btn btn--secondary"
            style={{ flex: 1 }}
            onClick={() => {
              setMobileOpen(false);
              onOpenTerminal();
            }}
          >
            <Terminal size={16} />
            Terminal
          </button>
          <button
            type="button"
            className="btn btn--primary"
            style={{ flex: 1 }}
            onClick={() => {
              setMobileOpen(false);
              onOpenPalette();
            }}
          >
            <Command size={16} />
            Command Palette
          </button>
        </div>
      </div>
    </>
  );
}
