import { useState } from 'react';
import { Bot, Cpu, Database, Layout, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../../data/skills';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Skills.css';

const CATEGORY_ICONS = {
  Layout,
  Server,
  Database,
  Cpu,
  Wrench,
  Bot
};

function getLevelClass(level) {
  if (level === 'Working Knowledge') return 'skill-item__badge--working';
  if (level === 'Familiar') return 'skill-item__badge--familiar';
  return 'skill-item__badge--learning';
}

const SKILL_ICONS = {
  HTML5: 'html5/html5-original',
  CSS3: 'css3/css3-original',
  JavaScript: 'javascript/javascript-original',
  ReactJS: 'react/react-original',
  Bootstrap: 'bootstrap/bootstrap-original',
  PHP: 'php/php-original',
  Java: 'java/java-original',
  'Node.js': 'nodejs/nodejs-original',
  MySQL: 'mysql/mysql-original',
  SQL: 'azuresqldatabase/azuresqldatabase-original',
  'VS Code': 'vscode/vscode-original',
  Git: 'git/git-original',
  GitHub: 'github/github-original',
  Canva: 'canva/canva-original',
  Python: 'python/python-original'
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [ref, isVisible] = useScrollReveal();

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Skills &amp; Technologies</span>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Technologies across full-stack web development, databases, computer science foundations,
            and AI-assisted engineering workflows.
          </p>
        </div>

        <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`skills__filter-btn ${selectedCategory === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Categories
          </button>

          {skillCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.icon] || Layout;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`skills__filter-btn ${selectedCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <Icon size={15} aria-hidden="true" />
                {cat.title}
              </button>
            );
          })}
        </div>

        <div className="skills__grid">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] || Layout;
            return (
              <article key={category.id} className="glass-card skill-cat">
                <div className="skill-cat__header">
                  <div className="skill-cat__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="skill-cat__title">{category.title}</h3>
                    <p className="skill-cat__desc">{category.description}</p>
                  </div>
                  <span className="skill-cat__count">{category.skills.length} tools</span>
                </div>

                <div className="skill-chips">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className="skill-chip">
                      {SKILL_ICONS[skill.name] ? (
                        <img
                          className="skill-chip__icon"
                          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${SKILL_ICONS[skill.name]}.svg`}
                          alt=""
                          loading="lazy"
                        />
                      ) : (
                        <span className="skill-chip__abbr">{skill.name.replace(/[^A-Za-z]/g,'').slice(0,2).toUpperCase()}</span>
                      )}
                      {skill.name}
                      <span className="skill-chip__pct">{skill.barScale}%</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
