import { useEffect, useState } from 'react';
import { ArrowUp, Command, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './Effects.css';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      setProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress__bar" style={{ width: `${progress}%` }} />
    </div>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? 'is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
    >
      <ArrowUp size={20} />
    </button>
  );
}

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (reducedMotion || !window.matchMedia) return;
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const sync = () => setEnabled(finePointer.matches);
    sync();
    finePointer.addEventListener('change', sync);
    return () => finePointer.removeEventListener('change', sync);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      const interactive = target?.closest?.('a, button, input, textarea, [role="button"]');
      setHovering(Boolean(interactive));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        className="cursor-glow"
        aria-hidden="true"
        style={{
          transform: `translate3d(${pos.x - 180}px, ${pos.y - 180}px, 0)`
        }}
      />
      <div
        className={`cursor-ring ${hovering ? 'is-hovering' : ''}`}
        aria-hidden="true"
        style={{
          transform: `translate3d(${pos.x - (hovering ? 19 : 13)}px, ${
            pos.y - (hovering ? 19 : 13)
          }px, 0)`
        }}
      />
    </>
  );
}

export function QuickDock({ onOpenTerminal, onOpenPalette }) {
  return (
    <div className="quick-dock" role="region" aria-label="Quick developer dock">
      <a
        href={personalInfo.social.github}
        target="_blank"
        rel="noopener noreferrer"
        className="quick-dock__item"
        aria-label="GitHub Profile"
        title="GitHub"
      >
        <Github size={16} />
      </a>
      <a
        href={personalInfo.social.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="quick-dock__item"
        aria-label="LinkedIn Profile"
        title="LinkedIn"
      >
        <Linkedin size={16} />
      </a>
      <a
        href={personalInfo.social.mailto}
        className="quick-dock__item"
        aria-label="Email Maitri Thakkar"
        title="Email"
      >
        <Mail size={16} />
      </a>
      <span className="quick-dock__divider" aria-hidden="true" />
      <button
        type="button"
        className="quick-dock__item"
        onClick={onOpenTerminal}
        aria-label="Open Terminal"
        title="Developer Terminal"
      >
        <Terminal size={16} />
      </button>
      <button
        type="button"
        className="quick-dock__item"
        onClick={onOpenPalette}
        aria-label="Open Command Palette"
        title="Command Palette (Ctrl+K)"
      >
        <Command size={16} />
      </button>
    </div>
  );
}
