import { useEffect, useState } from 'react';
import { Award, FolderGit2, GraduationCap, Layers, Trophy } from 'lucide-react';
import { statisticsConfig } from '../../data/statistics';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Statistics.css';

const STAT_ICONS = {
  FolderGit2,
  Award,
  Layers,
  Trophy,
  GraduationCap
};

function AnimatedCounter({ target, suffix, active }) {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (!active) return;
    if (reducedMotion) {
      setCount(target);
      return;
    }

    let frameId;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target, reducedMotion]);

  return (
    <span className="stat-card__value">
      {count}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.2 });

  return (
    <section id="statistics" className="stats-section" aria-label="Portfolio Highlights">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="stats-grid">
          {statisticsConfig.map((stat) => {
            const Icon = STAT_ICONS[stat.icon] || Layers;
            return (
              <article key={stat.id} className="glass-card stat-card">
                <div className="stat-card__icon" aria-hidden="true">
                  <Icon size={20} />
                </div>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} active={isVisible} />
                <h3 className="stat-card__label">{stat.label}</h3>
                <p className="stat-card__detail">{stat.detail}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
