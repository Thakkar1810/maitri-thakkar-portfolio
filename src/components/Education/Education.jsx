import { Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationList } from '../../data/education';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Education.css';

export default function Education() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">
            Academic <span className="gradient-text">Foundation</span>
          </h2>
          <p className="section-subtitle">
            Undergraduate computer applications education focused on software engineering,
            databases, and modern web technologies.
          </p>
        </div>

        <div className="education-wrap">
          {educationList.map((edu) => (
            <article key={edu.id} className="glass-card education-card">
              <div className="education-card__icon-col" aria-hidden="true">
                <div className="education-card__icon">
                  <GraduationCap size={30} />
                </div>
                <div className="education-card__line" />
              </div>

              <div>
                <div className="education-card__top">
                  <span className="education-card__status">{edu.status}</span>
                  <span className="education-card__period">
                    <Calendar size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                    {edu.period}
                  </span>
                </div>

                <h3 className="education-card__degree">{edu.degree}</h3>
                <p className="education-card__college">{edu.college}</p>
                <p className="education-card__university">{edu.university}</p>

                <div className="education-card__meta">
                  <span className="education-card__meta-item">
                    <MapPin size={15} color="#22D3EE" />
                    {edu.location}
                  </span>
                  {edu.cgpa && (
                    <span className="education-card__meta-item">
                      <Award size={15} color="#A78BFA" />
                      CGPA: <strong>{edu.cgpa}</strong>
                    </span>
                  )}
                </div>

                <div className="education-card__coursework">
                  <p className="education-card__course-label">
                    <BookOpen size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                    Relevant Coursework
                  </p>
                  <div className="education-card__pills">
                    {edu.coursework.map((course) => (
                      <span key={course} className="education-card__pill">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
