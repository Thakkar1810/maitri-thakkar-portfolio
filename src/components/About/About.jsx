import { useState } from 'react';
import { CheckCircle2, Code2, Sparkles, Target, User } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { featuredProjects } from '../../data/projects';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './About.css';

const ICON_MAP = {
  User,
  Code2,
  Sparkles,
  Target
};

export default function About() {
  const [viewMode, setViewMode] = useState('story');
  const [ref, isVisible] = useScrollReveal();

  const quickBrief = [
    `${personalInfo.educationSummary} at NVPAS, CVM University (CGPA: ${personalInfo.cgpa}).`,
    `Built ${featuredProjects.length} practical full-stack, hackathon, and academic projects including Qwiksy, Shree Ram Flour Mill, Baklend Bakery, FreshCart, and CareerSync.`,
    'Core hands-on stack: HTML5, CSS3, JavaScript (ES6+), ReactJS, PHP, Java, Node.js, SQL & MySQL.',
    'National-level hackathon recognition (CODEManthan 3.0 & TECHSPRINT 2.0) and AI-assisted development certifications.',
    'Ready for Software Development, Frontend, ReactJS & Full Stack internships.'
  ];

  return (
    <section id="about" className="section section--alt">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">
            Building Purposeful Software Through <span className="gradient-text">Curiosity &amp; Code</span>
          </h2>
          <p className="section-subtitle">
            {personalInfo.educationSummary} at {personalInfo.college}
          </p>
        </div>

        <div className="about__layout">
          <article className="glass-card about__story">
            <div className="about__story-head">
              <span className="about__learning-title" style={{ marginBottom: 0 }}>
                Developer Profile
              </span>
              <div className="about__view-switch" role="tablist" aria-label="About view mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'story'}
                  className={`about__view-btn ${viewMode === 'story' ? 'is-active' : ''}`}
                  onClick={() => setViewMode('story')}
                >
                  Full Story
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'brief'}
                  className={`about__view-btn ${viewMode === 'brief' ? 'is-active' : ''}`}
                  onClick={() => setViewMode('brief')}
                >
                  30-Sec Recruiter Brief
                </button>
              </div>
            </div>

            {viewMode === 'story' ? (
              <div className="about__paragraphs">
                {personalInfo.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            ) : (
              <ul className="about__brief-list">
                {quickBrief.map((point) => (
                  <li key={point} className="about__brief-item">
                    <CheckCircle2 size={17} color="#22D3EE" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="about__learning-box">
              <h3 className="about__learning-title">Current Learning Focus</h3>
              <div className="about__pills">
                {personalInfo.currentLearning.map((topic) => (
                  <span key={topic} className="about__pill">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <div className="about__cards">
            {personalInfo.aboutCards.map((card) => {
              const IconComponent = ICON_MAP[card.icon] || Code2;
              return (
                <article key={card.id} className="glass-card about-card">
                  <div className="about-card__icon" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                  <h3 className="about-card__title">{card.title}</h3>
                  <p className="about-card__desc">{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
