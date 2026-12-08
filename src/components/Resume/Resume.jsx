import { AlertCircle, Download, ExternalLink, FileText, Sparkles } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Resume.css';

export default function Resume({ onViewResume, onDownloadResume, resumeMissingNotice }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="resume" className="section section--alt">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="glass-card resume-card">
          <div>
            <p className="resume-card__eyebrow">
              <Sparkles size={15} />
              Curriculum Vitae
            </p>
            <h2 className="resume-card__title">
              “Let’s Build Something <span className="gradient-text">Great Together.</span>”
            </h2>
            <p className="resume-card__desc">
              “Explore my academic background, technical skills, projects, and development journey.”
            </p>

            <div className="resume-card__actions">
              <button type="button" className="btn btn--primary" onClick={onViewResume}>
                <ExternalLink size={17} />
                View Resume
              </button>

              <button type="button" className="btn btn--secondary" onClick={onDownloadResume}>
                <Download size={17} />
                Download Resume
              </button>
            </div>

            {resumeMissingNotice && (
              <div className="resume-card__notice" role="alert">
                <AlertCircle size={18} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{resumeMissingNotice}</span>
              </div>
            )}
          </div>

          <div className="resume-preview" aria-label="Resume Summary">
            <div className="resume-preview__header">
              <div className="resume-preview__doc">
                <FileText size={18} color="#3B82F6" />
                <span>{personalInfo.resume.fileName}</span>
              </div>
              <span className="resume-preview__badge">PDF Ready</span>
            </div>

            <div className="resume-preview__row">
              <span>Candidate</span>
              <strong>{personalInfo.fullName}</strong>
            </div>
            <div className="resume-preview__row">
              <span>Degree</span>
              <strong>TY BCA ({personalInfo.graduationPeriod})</strong>
            </div>
            <div className="resume-preview__row">
              <span>CGPA</span>
              <strong>{personalInfo.cgpa}</strong>
            </div>
            <div className="resume-preview__row">
              <span>Location</span>
              <strong>{personalInfo.location}</strong>
            </div>
            <div className="resume-preview__row">
              <span>Focus</span>
              <strong>Full Stack &amp; ReactJS</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
