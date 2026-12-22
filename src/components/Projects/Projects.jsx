import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Eye,
  Github,
  Globe,
  Layers,
  Rocket,
  Search,
  X
} from 'lucide-react';
import { featuredProjects, upcomingProjects } from '../../data/projects';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Projects.css';

const FILTER_OPTIONS = ['All', 'Full Stack', 'Hackathon', 'Academic'];

export default function Projects({ externalProjectId, onClearExternalProject }) {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const reducedMotion = useReducedMotion();
  const [ref, isVisible] = useScrollReveal();

  useEffect(() => {
    if (externalProjectId) {
      const match = featuredProjects.find((p) => p.id === externalProjectId);
      if (match) setSelectedProject(match);
      onClearExternalProject?.();
    }
  }, [externalProjectId, onClearExternalProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filteredProjects = featuredProjects.filter((project) => {
    const matchesCategory = filter === 'All' || project.category === filter;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesCategory;
    const haystack = [
      project.title,
      project.shortDescription,
      project.highlight,
      ...project.technologies
    ]
      .join(' ')
      .toLowerCase();
    return matchesCategory && haystack.includes(q);
  });

  const getCategoryCount = (option) =>
    option === 'All'
      ? featuredProjects.length
      : featuredProjects.filter((p) => p.category === option).length;

  const handleMouseMove = (e) => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(
      x * 4
    ).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="projects" className="section section--alt">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Featured Projects</span>
          <h2 className="section-title">
            Practical Projects &amp; <span className="gradient-text">Real-World Builds</span>
          </h2>
          <p className="section-subtitle">
            From full-stack PHP &amp; MySQL e-commerce platforms (Qwiksy, Shree Ram Flour Mill,
            Baklend Bakery, FreshCart) to national-level hackathon applications and academic builds.
          </p>
        </div>

        <div className="projects__toolbar">
          <div className="projects__filters" role="tablist" aria-label="Filter projects by category">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={filter === option}
                className={`projects__filter-btn ${filter === option ? 'is-active' : ''}`}
                onClick={() => setFilter(option)}
              >
                {option} ({getCategoryCount(option)})
              </button>
            ))}
          </div>

          <div className="projects__search">
            <Search size={16} className="projects__search-icon" aria-hidden="true" />
            <input
              type="search"
              className="projects__search-input"
              placeholder="Search projects or tech (e.g. PHP, Bakery)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search featured projects"
            />
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card projects__empty">
            <p>No projects matched “{searchQuery}”. Try clearing the search filter.</p>
          </div>
        ) : (
          <div className="projects__grid">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="glass-card project-card"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div className="project-card__browserbar" aria-hidden="true">
                  <span className="dot dot--red" />
                  <span className="dot dot--yellow" />
                  <span className="dot dot--green" />
                  <span className="project-card__browserbar-name">&lt;/&gt; {project.id}</span>
                  <span className="project-card__browserbar-cat">{project.category} / Full Stack</span>
                </div>
                <div className="project-card__media">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-card__img"
                    loading="lazy"
                  />
                  <span className="project-card__badge">{project.category}</span>
                </div>

                <div className="project-card__body">
                  <div className="project-card__meta-row">
                    <span className="project-card__highlight">{project.highlight}</span>
                    {project.team && (
                      <span className="project-card__team">Team: {project.team}</span>
                    )}
                  </div>

                  <h3 className="project-card__title">{project.title} <span className="project-card__featured">FEATURED</span></h3>

                  {project.tagline && (
                    <p className="project-card__tagline">“{project.tagline}”</p>
                  )}

                  <p className="project-card__desc">{project.shortDescription}</p>

                  {project.achievement && (
                    <div className="project-card__achievement">
                      <Award size={17} color="#22D3EE" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{project.achievement}</span>
                    </div>
                  )}

                  <div className="project-card__techs">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="project-card__tech">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.features?.length > 0 && (
                    <ul className="project-card__features">
                      {project.features.slice(0, 4).map((feat) => (
                        <li key={feat}>
                          <CheckCircle2 size={14} color="#22D3EE" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="project-card__actions">
                    {project.liveUrl ? (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                        <Globe size={15} />
                        View Website
                      </a>
                    ) : (
                      <Link to={project.demoPath} className="btn btn--primary">
                        <Globe size={15} />
                        View Website
                      </Link>
                    )}

                    <button
                      type="button"
                      className="btn btn--secondary"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Eye size={15} />
                      Details
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline"
                      >
                        <Github size={15} />
                        GitHub
                      </a>
                    )}

                    {project.localWampUrl && (
                      <a
                        href={project.localWampUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline"
                        title="Open local C:\wamp\www build when WAMP Server is running"
                      >
                        <ExternalLink size={15} />
                        Local WAMP
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Upcoming Projects */}
        <div className="upcoming">
          <div className="upcoming__header">
            <h3 className="upcoming__title">
              <Rocket size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }} />
              Upcoming Projects &amp; Exploration Roadmap
            </h3>
            <span className="upcoming__note">In Planning — Upcoming Projects</span>
          </div>

          <div className="upcoming__grid">
            {upcomingProjects.map((item) => (
              <article key={item.id} className="glass-card upcoming-card">
                <span className="upcoming-card__badge">{item.status}</span>
                <h4 className="upcoming-card__title">{item.title}</h4>
                <p className="upcoming-card__desc">{item.description}</p>
                <div className="project-card__techs">
                  {item.plannedStack.map((tech) => (
                    <span key={tech} className="project-card__tech">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-panel project-modal">
            <button
              type="button"
              className="project-modal__close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.imageAlt}
              className="project-modal__banner"
            />

            <div className="project-modal__content">
              <div className="project-card__meta-row">
                <span className="project-card__highlight">
                  {selectedProject.category} • {selectedProject.status}
                </span>
                {selectedProject.team && (
                  <span className="project-card__team">Team: {selectedProject.team}</span>
                )}
              </div>

              <h3 id="project-modal-title" className="project-modal__title">
                {selectedProject.title}
              </h3>

              {selectedProject.tagline && (
                <p className="project-card__tagline">“{selectedProject.tagline}”</p>
              )}

              <p className="project-card__desc">{selectedProject.fullDescription}</p>

              {selectedProject.architecture && (
                <div className="project-modal__arch">
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <Cpu size={15} color="#22D3EE" />
                    Architecture Notes
                  </strong>
                  <p>{selectedProject.architecture}</p>
                </div>
              )}

              {selectedProject.achievement && (
                <div className="project-card__achievement">
                  <Award size={18} color="#22D3EE" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{selectedProject.achievement}</span>
                </div>
              )}

              <div>
                <h4 style={{ fontSize: '0.92rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={16} color="#3B82F6" />
                  Technologies Used
                </h4>
                <div className="project-card__techs">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="project-card__tech">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '0.92rem', marginBottom: 10 }}>Key Features</h4>
                <ul className="project-modal__list">
                  {selectedProject.features.map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 size={16} color="#22D3EE" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-card__actions">
                {selectedProject.liveUrl ? (
                  <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                    <Globe size={16} />
                    View Website
                  </a>
                ) : (
                  <Link to={selectedProject.demoPath} className="btn btn--primary">
                    <Globe size={16} />
                    View Website
                  </Link>
                )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary"
                  >
                    <Github size={16} />
                    {selectedProject.githubLabel}
                  </a>
                )}

                {selectedProject.localWampUrl && (
                  <a
                    href={selectedProject.localWampUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                    title="Open local C:\wamp\www build when WAMP Server is running"
                  >
                    <ExternalLink size={16} />
                    Local WAMP ({selectedProject.localWampUrl.replace('http://localhost/', '')})
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
