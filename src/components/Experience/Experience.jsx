import { Briefcase, Calendar, MapPin, Trophy } from 'lucide-react';
import { experienceTimeline } from '../../data/experience';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Experience.css';

export default function Experience() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="experience" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Experience &amp; Activities</span>
          <h2 className="section-title">
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
My journey so far
          </p>
        </div>

        <div className="timeline">
          {experienceTimeline.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-item__dot" aria-hidden="true" />
              <article className="glass-card timeline-card">
                <span className="timeline-card__icon">
                  {item.badge.toLowerCase().includes('hackathon') ? <Trophy size={24} /> : <Briefcase size={24} />}
                </span>
                <div className="timeline-card__top">
                  <span className="timeline-card__badge">
                    <Briefcase size={13} aria-hidden="true" />
                    {item.badge}
                  </span>
                  <span className="timeline-card__period"><Calendar size={13} /> {item.period}</span>
                    <span className="timeline-card__period"><MapPin size={13} /> Gujarat, India</span>
                </div>
                <h3 className="timeline-card__title">{item.title}</h3>
                <p className="timeline-card__org">{item.organization}</p>
                <p className="timeline-card__desc">{item.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
