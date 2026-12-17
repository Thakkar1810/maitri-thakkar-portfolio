import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  Copy,
  FileText,
  FolderKanban,
  Globe,
  Moon,
  Search,
  Sun,
  Terminal as TerminalIcon,
  X
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/personalInfo';
import { featuredProjects } from '../../data/projects';
import { scrollToSection } from '../../utils/scrollUtils';
import { NAV_ITEMS } from '../Navbar/Navbar';
import './CommandPalette.css';

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenTerminal,
  onViewResume,
  onOpenProject
}) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const navActions = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: `Go to ${item.label}`,
      group: 'Navigation',
      icon: Compass,
      run: () => scrollToSection(item.id)
    }));

    const projectActions = featuredProjects.flatMap((project) => [
      {
        id: `demo-${project.id}`,
        label: `View Website: ${project.title}`,
        group: 'Live Websites',
        icon: Globe,
        run: () => navigate(project.demoPath)
      },
      {
        id: `proj-${project.id}`,
        label: `Inspect Project Details: ${project.title}`,
        group: 'Projects',
        icon: FolderKanban,
        run: () => {
          scrollToSection('projects');
          onOpenProject?.(project.id);
        }
      }
    ]);

    const utilityActions = [
      {
        id: 'toggle-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        group: 'Preferences',
        icon: theme === 'dark' ? Sun : Moon,
        run: toggleTheme
      },
      {
        id: 'open-terminal',
        label: 'Open Developer Terminal',
        group: 'Tools',
        icon: TerminalIcon,
        run: onOpenTerminal
      },
      {
        id: 'view-resume',
        label: 'View Resume PDF',
        group: 'Actions',
        icon: FileText,
        run: onViewResume
      },
      {
        id: 'copy-email',
        label: `Copy Email (${personalInfo.social.email})`,
        group: 'Contact',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(personalInfo.social.email);
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1600);
        }
      }
    ];

    return [...navActions, ...projectActions, ...utilityActions];
  }, [theme, toggleTheme, onOpenTerminal, onViewResume, onOpenProject, navigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const execute = (action) => {
    if (!action) return;
    action.run();
    if (action.id !== 'copy-email') {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((idx) => (filtered.length ? (idx + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((idx) =>
        filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(filtered[selectedIndex]);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel palette-modal" onKeyDown={handleKeyDown}>
        <div className="palette-search-row">
          <Search size={18} color="#3B82F6" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            placeholder="Search sections, projects, or actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search command palette"
          />
          <button
            type="button"
            className="terminal-close"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={18} />
          </button>
        </div>

        <div className="palette-list" role="listbox">
          {filtered.length === 0 ? (
            <p style={{ padding: 20, textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No matching commands found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={idx === selectedIndex}
                  className={`palette-item ${idx === selectedIndex ? 'is-selected' : ''}`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => execute(item)}
                >
                  <span className="palette-item__left">
                    <Icon size={16} color="#22D3EE" aria-hidden="true" />
                    <span>
                      {item.id === 'copy-email' && copiedEmail
                        ? 'Copied email to clipboard!'
                        : item.label}
                    </span>
                  </span>
                  <span className="palette-item__group">{item.group}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="palette-footer">
          <span>Use ↑ ↓ to navigate • Enter to run</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
