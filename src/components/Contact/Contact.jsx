import { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  User
} from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { submitContactInquiry, validateContactForm } from '../../utils/contactService';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);
  const [ref, isVisible] = useScrollReveal();

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject || 'Portfolio Inquiry for Maitri Thakkar');
    const body = encodeURIComponent(
      `Hi Maitri,\n\nName: ${form.name || 'Visitor'}\nEmail: ${form.email || 'N/A'}\n\n${form.message}`
    );
    return `${personalInfo.social.mailto}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContactInquiry(form);
      setStatus({ type: 'success', mode: result.mode, text: result.message });
      if (result.mode === 'api') {
        setForm(INITIAL_FORM);
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Something went wrong while submitting the form.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">
            “Have an Opportunity or <span className="gradient-text">Project in Mind?</span>”
          </h2>
          <p className="section-subtitle">
            “I’m always interested in connecting with people, exploring opportunities, and discussing
            exciting development projects.”
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info-col">
            <article className="glass-card contact-card">
              <h3 className="contact-card__title">Direct Contact Details</h3>

              <div className="contact-details">
                <div className="contact-detail">
                  <div className="contact-detail__icon" aria-hidden="true">
                    <User size={18} />
                  </div>
                  <div>
                    <p className="contact-detail__label">Name</p>
                    <p className="contact-detail__value">{personalInfo.fullName}</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-detail__icon" aria-hidden="true">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="contact-detail__label">Email</p>
                    <a href={personalInfo.social.mailto} className="contact-detail__value">
                      {personalInfo.social.email}
                    </a>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-detail__icon" aria-hidden="true">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="contact-detail__label">Location</p>
                    <p className="contact-detail__value">{personalInfo.location}</p>
                  </div>
                </div>
              </div>

              <div className="contact-channels">
                <div className="contact-channel">
                  <p className="contact-channel__eyebrow">Primary Channel</p>
                  <h4>Email Me</h4>
                  <p>Direct inquiries, internship offers &amp; project proposals</p>
                  <code>{personalInfo.social.email}</code>
                  <div className="contact-channel__actions">
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.social.email}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary contact-channel__btn"
                    >
                      <ExternalLink size={16} /> Open Gmail
                    </a>
                    <button
                      type="button"
                      className="btn btn--secondary contact-channel__copy"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(personalInfo.social.email);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                        } catch { setCopied(false); }
                      }}
                    >
                      <Copy size={15} /> {copied ? 'Copied ✓' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="contact-channel">
                  <span className="contact-channel__icon"><Linkedin size={22} /></span>
                  <p className="contact-channel__eyebrow">Professional Network</p>
                  <h4>LinkedIn</h4>
                  <p>Connect, review background &amp; message directly</p>
                  <code>linkedin.com/in/maitri-thakkar-26a66a370</code>
                  <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--primary contact-channel__btn">
                    Connect on LinkedIn
                  </a>
                </div>

                <div className="contact-channel">
                  <span className="contact-channel__icon"><Github size={22} /></span>
                  <p className="contact-channel__eyebrow">Code &amp; Contributions</p>
                  <h4>GitHub</h4>
                  <p>Explore repositories, projects &amp; code commits</p>
                  <code>github.com/Thakkar1810</code>
                  <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="btn btn--primary contact-channel__btn">
                    Explore GitHub
                  </a>
                </div>
              </div>
            </article>

            <article className="glass-card location-card">
              <div className="location-card__map">
                <div className="location-card__pin" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <strong style={{ fontSize: '0.96rem' }}>{personalInfo.location}</strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Available for Remote &amp; On-Site Internships
                </span>
                <a
                  href="https://maps.google.com/?q=Anand,Gujarat,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                  style={{ padding: '6px 12px', fontSize: '0.78rem', marginTop: 4 }}
                >
                  <ExternalLink size={13} />
                  Open in Google Maps
                </a>
              </div>
            </article>
          </div>

          <article className="glass-card contact-form-card">
            <h3 className="contact-card__title" style={{ marginBottom: 18 }}>
              Send a Message
            </h3>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name" className="form-field__label">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className={`form-field__input ${errors.name ? 'has-error' : ''}`}
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  required
                />
                {errors.name && (
                  <span id="error-name" className="form-field__error">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-field__label">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className={`form-field__input ${errors.email ? 'has-error' : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  required
                />
                {errors.email && (
                  <span id="error-email" className="form-field__error">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-field__label">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className={`form-field__input ${errors.subject ? 'has-error' : ''}`}
                  placeholder="Internship opportunity, project collaboration, etc."
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  required
                />
                {errors.subject && (
                  <span id="error-subject" className="form-field__error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-field__label">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  className={`form-field__textarea ${errors.message ? 'has-error' : ''}`}
                  placeholder="Tell me about your project, internship role, or question..."
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  required
                />
                {errors.message && (
                  <span id="error-message" className="form-field__error">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn--primary" disabled={submitting}>
                <Send size={17} />
                {submitting ? 'Validating...' : 'Prepare & Send Message'}
              </button>

              {status && (
                <div
                  className={`contact-form__status ${
                    status.type === 'success'
                      ? 'contact-form__status--success'
                      : 'contact-form__status--error'
                  }`}
                  role="status"
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <CheckCircle2 size={18} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{status.text}</span>
                  </div>
                  {status.mode === 'handoff' && (
                    <div>
                      <a href={buildMailtoHref()} className="btn btn--secondary" style={{ padding: '8px 14px', fontSize: '0.82rem' }}>
                        <Mail size={15} />
                        Open in Email App
                      </a>
                    </div>
                  )}
                </div>
              )}
            </form>
          </article>
        </div>
      </div>
    </section>
  );
}
