import { useState } from 'react';
import {
  AlertCircle,
  Award,
  Briefcase,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Layers
} from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { completedCertifications } from '../../data/certifications';
import { featuredProjects } from '../../data/projects';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Resume.css';

export default function Resume({ onViewResume, onDownloadResume, resumeMissingNotice }) {
  const [ref, isVisible] = useScrollReveal();
  const [showPreview, setShowPreview] = useState(false);

  const stats = [
    { icon: Briefcase, title: 'Full Stack', sub: 'PHP, MySQL, React & JavaScript' },
    { icon: GraduationCap, title: `BCA (${personalInfo.cgpa.split(' ')[0]})`, sub: 'Charutar Vidya Mandal University' },
    { icon: Award, title: `${completedCertifications.length} Certs`, sub: 'DevTown, Anthropic, Outskill & Hackathon' },
    { icon: Layers, title: `${featuredProjects.length} Projects`, sub: 'Qwiksy, Flour Mill, Baklend, FreshCart & more' }
  ];

  return (
    <section id="resume" className="section section--alt">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="glass-card resume-card resume-card--meet">
          <p className="resume-card__eyebrow">Official CV &amp; Resume</p>
          <h2 className="resume-card__title">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="resume-card__desc">
            View or download my verified resume directly. Includes full details on my technical
            stack, project history, education, and certifications.
          </p>

          <div className="resume-card__actions resume-card__actions--stack">
            <button
              type="button"
              className="btn btn--primary resume-btn"
              onClick={() => setShowPreview((v) => !v)}
            >
              <Eye size={17} />
              {showPreview ? 'Hide Preview' : 'Preview in Page'}
            </button>
            <button type="button" className="btn btn--secondary resume-btn" onClick={onViewResume}>
              <ExternalLink size={17} />
              New Tab
            </button>
            <button type="button" className="btn btn--secondary resume-btn" onClick={onDownloadResume}>
              <Download size={17} />
              Download PDF
            </button>
          </div>

          {resumeMissingNotice && (
            <div className="resume-card__notice" role="alert">
              <AlertCircle size={18} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{resumeMissingNotice}</span>
            </div>
          )}

          {showPreview && (
            <div className="resume-embed">
              <div className="resume-embed__bar">
                <FileText size={16} />
                <span>{personalInfo.resume.fileName}</span>
              </div>
              <iframe
                title="Maitri Thakkar Resume Preview"
                src={personalInfo.resume.path}
                className="resume-embed__frame"
              />
            </div>
          )}

          <div className="resume-stats">
            {stats.map(({ icon: Icon, title, sub }) => (
              <div key={title} className="resume-stat">
                <span className="resume-stat__icon">
                  <Icon size={22} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <span>{sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
