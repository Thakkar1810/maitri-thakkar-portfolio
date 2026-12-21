import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Globe } from 'lucide-react';
import { wampDemoConfigs } from '../data/demoConfigs';
import { featuredProjects } from '../data/projects';
import StorefrontDemo from '../components/Demos/StorefrontDemo';
import CareerSyncDemo from '../components/Demos/CareerSyncDemo';
import SmartAttendanceDemo from '../components/Demos/SmartAttendanceDemo';
import '../components/Demos/DemoShared.css';

export default function ProjectDemoPage() {
  const { projectId } = useParams();
  const project = featuredProjects.find((p) => p.id === projectId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [projectId]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const wampConfig = wampDemoConfigs[project.id];

  const renderWebsite = () => {
    if (wampConfig) {
      return <StorefrontDemo key={project.id} config={wampConfig} />;
    }
    if (project.id === 'careersync') {
      return <CareerSyncDemo />;
    }
    if (project.id === 'smart-attendance-system') {
      return <SmartAttendanceDemo />;
    }
    return <Navigate to="/" replace />;
  };

  return (
    <div className="demo-shell">
      <div className="demo-topbar">
        <div className="demo-topbar__left">
          <Link to="/" className="btn btn--secondary" style={{ padding: '7px 14px', fontSize: '0.82rem' }}>
            <ArrowLeft size={15} />
            Back to Portfolio
          </Link>

          <span className="demo-topbar__pill">
            <Globe size={13} />
            Live Website View
          </span>

          <strong className="demo-topbar__title" style={{ fontSize: '0.95rem' }}>{project.title}</strong>
        </div>

        <div className="demo-topbar__right">
          {/* Quick 1-click website switcher across all projects */}
          <div className="demo-switcher" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {featuredProjects.map((item) => (
              <Link
                key={item.id}
                to={item.demoPath}
                style={{
                  padding: '5px 11px',
                  borderRadius: 9999,
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  border: `1px solid ${
                    item.id === project.id ? '#22D3EE' : 'rgba(148,163,184,0.28)'
                  }`,
                  background:
                    item.id === project.id ? 'rgba(6, 182, 212, 0.2)' : 'rgba(15, 23, 42, 0.6)',
                  color: item.id === project.id ? '#67E8F9' : '#CBD5E1'
                }}
              >
                {item.shortTabLabel || item.title.split('–')[0].trim()}
              </Link>
            ))}
          </div>

          {project.localWampUrl && (
            <a
              href={project.localWampUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
              style={{ padding: '7px 13px', fontSize: '0.78rem', color: '#E2E8F0' }}
              title="Opens your local C:\wamp\www copy when WAMP Server is running on localhost"
            >
              <ExternalLink size={14} />
              Local WAMP
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              style={{ padding: '7px 13px', fontSize: '0.78rem' }}
            >
              <Github size={14} />
              GitHub
            </a>
          )}
        </div>
      </div>

      {renderWebsite()}
    </div>
  );
}
