import { personalInfo } from '../../data/personalInfo';
import './Loader.css';

export default function Loader({ isDone }) {
  return (
    <div
      className={`loader-overlay ${isDone ? 'is-hidden' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Maitri Thakkar Portfolio"
    >
      <div className="loader-badge">
        {personalInfo.brandLogo ? (
          <img src={personalInfo.brandLogo} alt="" className="loader-logo-img" />
        ) : (
          <span className="loader-initials">MT</span>
        )}
      </div>
      <div className="loader-bar-track" aria-hidden="true">
        <div className="loader-bar-fill" />
      </div>
      <p className="loader-caption">Maitri Thakkar • Portfolio</p>
    </div>
  );
}
