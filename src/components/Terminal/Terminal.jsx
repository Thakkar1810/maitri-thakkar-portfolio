import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { featuredProjects } from '../../data/projects';
import { completedCertifications } from '../../data/certifications';
import { useTheme } from '../../context/ThemeContext';
import { scrollToSection } from '../../utils/scrollUtils';
import './Terminal.css';

const HELP_TEXT = [
  'Available commands:',
  '  help            Show available commands',
  '  whoami          Display developer profile summary',
  '  skills          List core technical stack',
  '  projects        List featured projects',
  '  education       Show BCA academic details',
  '  certifications  List completed certifications & achievements',
  '  contact         Show email, LinkedIn, GitHub & location',
  '  goto <section>  Jump to section (hero, about, skills, projects, contact...)',
  '  theme           Toggle Dark / Light mode',
  '  resume          Open Maitri Thakkar Resume PDF',
  '  clear           Clear terminal output',
  '  exit            Close terminal'
].join('\n');

export default function Terminal({ isOpen, onClose, onViewResume }) {
  const { theme, toggleTheme } = useTheme();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'welcome',
      out: `Maitri Thakkar Interactive Developer Terminal\nType "help" to inspect profile data or navigate sections.`
    }
  ]);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [base, ...args] = trimmed.toLowerCase().split(/\s+/);

    if (base === 'clear') {
      setHistory([]);
      return;
    }

    if (base === 'exit' || base === 'quit') {
      onClose();
      return;
    }

    let out = '';

    switch (base) {
      case 'help':
        out = HELP_TEXT;
        break;
      case 'whoami':
        out = `${personalInfo.fullName}\n${personalInfo.headline}\n${personalInfo.educationSummary} • ${personalInfo.location}`;
        break;
      case 'skills':
        out =
          'Frontend : HTML5, CSS3, JavaScript, ReactJS, Bootstrap, Responsive Design\nBackend  : PHP, Java, Node.js\nDatabase : MySQL, SQL\nTools    : VS Code, Git, GitHub, NetBeans, WAMP Server, Claude, ChatGPT, Copilot, Cursor';
        break;
      case 'projects':
        out = featuredProjects.map((p, idx) => `${idx + 1}. ${p.title} [${p.category}]`).join('\n');
        break;
      case 'education':
        out = `Bachelor of Computer Applications (BCA)\n${personalInfo.college}\n${personalInfo.university} (${personalInfo.graduationPeriod})\nCGPA: ${personalInfo.cgpa}`;
        break;
      case 'certifications':
        out = completedCertifications.map((c, idx) => `${idx + 1}. ${c.title} — ${c.issuer}`).join('\n');
        break;
      case 'contact':
        out = `Email    : ${personalInfo.social.email}\nLinkedIn : ${personalInfo.social.linkedin}\nGitHub   : ${personalInfo.social.github}\nLocation : ${personalInfo.location}`;
        break;
      case 'theme':
        toggleTheme();
        out = `Switched theme from ${theme} to ${theme === 'dark' ? 'light' : 'dark'} mode.`;
        break;
      case 'resume':
        onViewResume?.();
        out = 'Opening Maitri_Thakkar_Resume.pdf...';
        break;
      case 'goto': {
        const target = args[0];
        if (!target) {
          out = 'Usage: goto <section> (e.g. goto projects)';
        } else if (document.getElementById(target)) {
          scrollToSection(target);
          onClose();
          return;
        } else {
          out = `Section "${target}" not found.`;
        }
        break;
      }
      default:
        out = `Command not recognized: "${trimmed}". Type "help" for available commands.`;
    }

    setHistory((prev) => [...prev, { cmd: trimmed, out }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Developer Terminal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel terminal-modal">
        <div className="terminal-header">
          <div className="terminal-dots" aria-hidden="true">
            <span className="terminal-dot" style={{ background: '#ef4444' }} />
            <span className="terminal-dot" style={{ background: '#f59e0b' }} />
            <span className="terminal-dot" style={{ background: '#10b981' }} />
          </div>
          <span className="terminal-title">maitri@portfolio: ~</span>
          <button
            type="button"
            className="terminal-close"
            onClick={onClose}
            aria-label="Close terminal"
          >
            <X size={17} />
          </button>
        </div>

        <div className="terminal-body" ref={bodyRef} onClick={() => inputRef.current?.focus()}>
          {history.map((item, idx) => (
            <div key={idx}>
              <div className="terminal-entry__cmd">$ {item.cmd}</div>
              <div className="terminal-entry__out">{item.out}</div>
            </div>
          ))}
        </div>

        <form className="terminal-input-row" onSubmit={handleSubmit}>
          <span className="terminal-prompt" aria-hidden="true">
            &gt;
          </span>
          <input
            ref={inputRef}
            type="text"
            className="terminal-input"
            placeholder="Type a command (help, projects, skills, contact...)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Terminal command input"
          />
        </form>
      </div>
    </div>
  );
}
