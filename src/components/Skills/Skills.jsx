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
            Technical Toolkit &amp; <span className="gradient-text">Core Capabilities</span>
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
                </div>

                <div className="skill-list">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-item__top">
                        <span className="skill-item__name">{skill.name}</span>
                        <div className="skill-item__meta">
                          <span className="skill-item__tag">{skill.tag}</span>
                          <span className={`skill-item__badge ${getLevelClass(skill.level)}`}>
                            {skill.level}
                          </span>
                        </div>
                      </div>
                      <div className="skill-item__track" aria-hidden="true">
                        <div
                          className="skill-item__fill"
                          style={{ width: isVisible ? `${skill.barScale}%` : '0%' }}
                        />
                      </div>
                    </div>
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
