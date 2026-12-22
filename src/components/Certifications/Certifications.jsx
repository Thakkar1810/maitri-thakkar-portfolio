import { useEffect, useState } from 'react';
import { Award, Brain, Clock, Cpu, Database, Eye, Trophy, X } from 'lucide-react';
import { completedCertifications, upcomingCertifications } from '../../data/certifications';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Certifications.css';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="section section--alt">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Certifications &amp; Achievements</span>
          <h2 className="section-title">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle">Validated skills &amp; achievements</p>
        </div>

        <div className="certs__grid">
          {completedCertifications.map((cert) => (
            <article key={cert.id} className="glass-card cert-card cert-card--meet">
              <span className="cert-card__icon">
                {cert.badge.includes('AI') ? <Brain size={26} /> : cert.badge.includes('Appreciation') ? <Trophy size={26} /> : cert.badge.includes('Workshop') ? <Cpu size={26} /> : <Database size={26} />}
              </span>
              <div className="cert-card__body">
                <span className="cert-card__tag cert-card__tag--meet">{cert.badge}</span>
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>
                <p className="cert-card__date">{cert.date}</p>
                <p className="cert-card__desc">{cert.description}</p>
                <div className="cert-card__footer">
                  <button
                    type="button"
                    className="btn btn--outline"
                    style={{ padding: '8px 14px', fontSize: '0.82rem' }}
                    onClick={() => setSelectedCert(cert)}
                  >
                    <Eye size={15} />
                    View Certificate
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Upcoming / Placeholder Certifications */}
        <div className="certs-future">
          <div className="certs-future__header">
            <h3 className="certs-future__title">
              <Clock size={18} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }} />
              Planned &amp; Upcoming Certification Tracks
            </h3>
            <span className="certs-future__pill">
              Placeholder Slots — Not Yet Completed
            </span>
          </div>

          <div className="certs-future__grid">
            {upcomingCertifications.map((item) => (
              <article key={item.id} className="glass-card cert-placeholder">
                <span className="cert-placeholder__status">{item.status}</span>
                <h4 className="cert-placeholder__title">{item.title}</h4>
                <p className="cert-placeholder__desc">{item.description}</p>
                <button
                  type="button"
                  className="btn btn--secondary"
                  style={{ padding: '7px 12px', fontSize: '0.78rem', alignSelf: 'flex-start' }}
                  onClick={() => setSelectedCert(item)}
                >
                  <Eye size={14} />
                  Preview Slot
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Screen Certificate Preview Modal */}
      {selectedCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCert(null);
          }}
        >
          <div className="modal-panel cert-modal">
            <div className="cert-modal__top">
              <div>
                <p className="cert-card__issuer" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Award size={16} />
                  {selectedCert.issuer}
                </p>
                <h3 id="cert-modal-title" className="cert-modal__title" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', marginTop: 4 }}>
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                className="cert-modal__close"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
              >
                <X size={18} />
              </button>
            </div>


            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65 }}>
              {selectedCert.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
