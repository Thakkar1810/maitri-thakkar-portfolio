import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className={`theme-toggle__icon theme-toggle__icon--sun ${!isDark ? 'is-active' : 'is-inactive'}`}>
        <Sun size={18} />
      </span>
      <span className={`theme-toggle__icon theme-toggle__icon--moon ${isDark ? 'is-active' : 'is-inactive'}`}>
        <Moon size={18} />
      </span>
    </button>
  );
}
