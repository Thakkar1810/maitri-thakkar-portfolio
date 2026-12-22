import { ArrowUpRight, CheckCircle2, Globe, LayoutDashboard, ShoppingCart } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './WhatIBuild.css';

const CARDS = [
  {
    icon: Globe,
    tag: 'Frontend & Full-Stack',
    title: 'Web Applications',
    desc: 'Responsive web apps with clean component structure and smooth navigation.',
    points: [
      'ReactJS, JavaScript & PHP full-stack web apps',
      'Light/dark theming and mobile-first layouts',
      'Layouts tested on phones and desktops',
      'Login, cart, checkout & admin flows'
    ],
    tech: ['ReactJS', 'JavaScript', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
    linkText: 'Qwiksy & FreshCart',
    href: 'https://thakkar1810.github.io/qwiksy/'
  },
  {
    icon: ShoppingCart,
    tag: 'Commerce & Business',
    title: 'E-Commerce & Retail Systems',
    desc: 'Complete digital storefronts with product catalogs, checkout workflows, invoices, and admin dashboards.',
    points: [
      'Product catalog with search, filters & categories',
      'Cart, checkout and invoice generation',
      'Customer and admin login panels',
      'Order management with status updates'
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'WAMP'],
    linkText: 'Shree Ram Flour Mill & Baklend Bakery',
    href: 'https://thakkar1810.github.io/shree-ram-flour-mill/'
  },
  {
    icon: LayoutDashboard,
    tag: 'Hackathon & Academic',
    title: 'Dashboards & Smart Tools',
    desc: 'Practical tools built in hackathons and academics — career guidance, attendance, and data-driven dashboards.',
    points: [
      'CareerSync — skill-to-career guidance platform',
      'Smart Attendance System for classrooms',
      'Clean dashboards with real project data',
      'Built with team collaboration at national hackathons'
    ],
    tech: ['ReactJS', 'Java', 'SQL', 'AI Tools'],
    linkText: 'See Featured Projects',
    href: '#projects'
  }
];

export default function WhatIBuild() {
  const [ref, isVisible] = useScrollReveal();
  return (
    <section id="what-i-build" className="section section--alt">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <h2 className="section-title">
            What I <span className="gradient-text">Build</span>
          </h2>
          <p className="section-subtitle">
            The kinds of web apps, stores, and tools I work on most.
          </p>
        </div>
        <div className="build-grid">
          {CARDS.map(({ icon: Icon, ...card }) => (
            <article key={card.title} className="glass-card build-card">
              <div className="build-card__top">
                <span className="build-card__icon"><Icon size={24} /></span>
                <span className="build-card__tag">{card.tag}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <ul>
                {card.points.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={17} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="build-card__tech">
                {card.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <a
                href={card.href}
                {...(card.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="build-card__link"
              >
                {card.linkText} <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
