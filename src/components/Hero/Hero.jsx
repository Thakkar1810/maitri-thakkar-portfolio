import { useState } from 'react';
import {
  ArrowDown,
  Code2,
  Copy,
  Download,
  FolderKanban,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
  User
} from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { featuredProjects } from '../../data/projects';
import { useTypewriter } from '../../hooks/useTypewriter';
import { scrollToSection } from '../../utils/scrollUtils';
import './Hero.css';

export default function Hero({ onResumeDownload, onOpenTerminal }) {
  const [visualMode, setVisualMode] = useState('profile');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const typedRole = useTypewriter(personalInfo.typingRoles);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.social.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1600);
  };

  return (
    <section id="hero" className="hero" aria-label="Introduction">
      <div className="hero__orb hero__orb--blue" aria-hidden="true" />
      <div className="hero__orb hero__orb--purple" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__pill">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>Open to Software &amp; Web Development Internships</span>
            <span aria-hidden="true">•</span>
            <MapPin size={14} aria-hidden="true" />
            <span>{personalInfo.location}</span>
          </div>

          <p className="hero__greeting">{personalInfo.heroGreeting}</p>
          <h1 className="hero__name">
            <span className="gradient-text">{personalInfo.fullName}</span>
          </h1>
          <p className="hero__role-static">{personalInfo.heroTitle}</p>

          <p className="hero__typing-line" aria-live="polite">
            <span>Building as a</span>
            <span className="hero__typing-word">{typedRole}</span>
            <span className="hero__cursor" aria-hidden="true" />
          </p>

          <p className="hero__intro">“{personalInfo.heroIntro}”</p>

          <div className="hero__cta-group">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollToSection('projects')}
            >
              <FolderKanban size={18} />
              View My Projects
            </button>

            <button type="button" className="btn btn--secondary" onClick={onResumeDownload}>
              <Download size={18} />
              Download Resume
            </button>

            <button
              type="button"
              className="btn btn--outline"
              onClick={() => scrollToSection('contact')}
            >
              <Mail size={18} />
              Contact Me
            </button>
          </div>

          <div className="hero__social-row">
            <span className="hero__social-label">Connect with me:</span>
            <div className="hero__social-links">
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-icon"
                aria-label="Maitri Thakkar on LinkedIn"
                title="LinkedIn Profile"
              >
                <Linkedin size={19} />
              </a>

              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-icon"
                aria-label="Maitri Thakkar on GitHub"
                title="GitHub Profile"
              >
                <Github size={19} />
              </a>

              <a
                href={personalInfo.social.mailto}
                className="hero__social-icon"
                aria-label="Email Maitri Thakkar"
                title={personalInfo.social.email}
              >
                <Mail size={19} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__mode-switch" role="tablist" aria-label="Spotlight view switcher">
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'profile'}
              className={`hero__mode-btn ${visualMode === 'profile' ? 'is-active' : ''}`}
              onClick={() => setVisualMode('profile')}
            >
              <User size={14} />
              Profile Frame
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'spec'}
              className={`hero__mode-btn ${visualMode === 'spec' ? 'is-active' : ''}`}
              onClick={() => setVisualMode('spec')}
            >
              <Code2 size={14} />
              Live Dev Spec
            </button>
          </div>

          {visualMode === 'profile' ? (
            <div className="hero__avatar-shell">
              <div className="hero__avatar-ring">
                <div
                  className={`hero__avatar-inner ${
                    personalInfo.profileImage ? 'hero__avatar-inner--photo' : ''
                  }`}
                >
                  {personalInfo.profileImage ? (
                    <img
                      src={personalInfo.profileImage}
                      alt={`${personalInfo.fullName} portrait`}
                      className="hero__avatar-photo"
                    />
                  ) : (
                    <>
                      <div className="hero__monogram" aria-hidden="true">
                        {personalInfo.initials}
                      </div>
                      <p className="hero__avatar-tag">{personalInfo.fullName}</p>
                      <p className="hero__avatar-sub">TY BCA • Full Stack &amp; ReactJS</p>
                    </>
                  )}
                </div>
              </div>

              <div className="hero__float-chip hero__float-chip--top" aria-hidden="true">
                <Code2 size={15} color="#22D3EE" />
                <span>ReactJS &amp; Full Stack</span>
              </div>

              <div className="hero__float-chip hero__float-chip--mid" aria-hidden="true">
                <Layers size={15} color="#34D399" />
                <span>{featuredProjects.length} Projects</span>
              </div>

              <div className="hero__float-chip hero__float-chip--bottom" aria-hidden="true">
                <Sparkles size={15} color="#A78BFA" />
                <span>NVPAS • CVM University</span>
              </div>
            </div>
          ) : (
            <div className="dev-spec-card" aria-label="Developer Specification Card">
              <div className="dev-spec-card__bar">
                <div className="dev-spec-card__dots" aria-hidden="true">
                  <span style={{ background: '#ef4444' }} />
                  <span style={{ background: '#f59e0b' }} />
                  <span style={{ background: '#10b981' }} />
                </div>
                <span className="dev-spec-card__filename">maitri.profile.js</span>
              </div>

              <pre className="dev-spec-card__code">
                <code>
                  <span className="code-kw">const</span> developer = {'{\n'}
                  {'  '}
                  <span className="code-key">name</span>:{' '}
                  <span className="code-str">"{personalInfo.fullName}"</span>,{'\n'}
                  {'  '}
                  <span className="code-key">education</span>:{' '}
                  <span className="code-str">"TY BCA (2024–2027)"</span>,{'\n'}
                  {'  '}
                  <span className="code-key">cgpa</span>:{' '}
                  <span className="code-str">"{personalInfo.cgpa}"</span>,{'\n'}
                  {'  '}
                  <span className="code-key">location</span>:{' '}
                  <span className="code-str">"{personalInfo.location}"</span>,{'\n'}
                  {'  '}
                  <span className="code-key">stack</span>: [
                  <span className="code-str">"ReactJS"</span>,{' '}
                  <span className="code-str">"JS"</span>,{' '}
                  <span className="code-str">"PHP"</span>,{' '}
                  <span className="code-str">"MySQL"</span>],{'\n'}
                  {'  '}
                  <span className="code-key">projectsBuilt</span>:{' '}
                  <span className="code-num">{featuredProjects.length}</span>,{'\n'}
                  {'  '}
                  <span className="code-key">readyFor</span>:{' '}
                  <span className="code-str">"Internships &amp; SWE Roles"</span>
                  {'\n}'};
                </code>
              </pre>

              <div className="dev-spec-card__footer">
                <button
                  type="button"
                  className="btn btn--secondary"
                  style={{ padding: '7px 13px', fontSize: '0.78rem' }}
                  onClick={handleCopyEmail}
                >
                  <Copy size={13} />
                  {copiedEmail ? 'Email Copied!' : 'Copy Email'}
                </button>
                <button
                  type="button"
                  className="btn btn--primary"
                  style={{ padding: '7px 13px', fontSize: '0.78rem' }}
                  onClick={onOpenTerminal}
                >
                  <Terminal size={13} />
                  Open Terminal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        className="hero__scroll-cue"
        onClick={() => scrollToSection('statistics')}
        aria-label="Scroll down to explore portfolio"
      >
        <span>Scroll</span>
        <ArrowDown size={16} />
      </button>
    </section>
  );
}
