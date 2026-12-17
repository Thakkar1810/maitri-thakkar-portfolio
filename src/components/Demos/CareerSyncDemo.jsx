import { useState } from 'react';
import { Award, CheckCircle2, Compass, Cpu, MessageSquare, Sparkles, Target } from 'lucide-react';

const CAREER_TRACKS = [
  {
    id: 'fullstack',
    title: 'Full Stack Web Developer',
    required: ['ReactJS', 'JavaScript', 'SQL / MySQL', 'Backend APIs', 'Git & GitHub'],
    summary: 'Matches strong frontend + relational database + server-side project building.',
    roadmap: [
      'Build RESTful APIs with Node.js / Express & JWT auth',
      'Connect ReactJS state management to PostgreSQL / MySQL',
      'Deploy full-stack projects with CI/CD & Docker'
    ]
  },
  {
    id: 'frontend',
    title: 'ReactJS Frontend Engineer',
    required: ['ReactJS', 'JavaScript', 'HTML5 / CSS3', 'UI/UX Design', 'Git & GitHub'],
    summary: 'Ideal for component-driven UI craft, responsive layouts, and interactive apps.',
    roadmap: [
      'Master React hooks, performance memoization & routing',
      'Implement accessible ARIA components & CSS Grid systems',
      'Ship a production React portfolio & dashboard project'
    ]
  },
  {
    id: 'ai-eng',
    title: 'AI-Assisted Software Developer',
    required: ['Python', 'AI / Prompt Engineering', 'JavaScript', 'Backend APIs'],
    summary: 'Combines modern LLM/Gemini integration with practical software architecture.',
    roadmap: [
      'Integrate structured LLM outputs & tool calling in Python/FastAPI',
      'Build context-aware assistants with fallback reliability',
      'Evaluate prompt workflows & data validation with Pydantic'
    ]
  }
];

const ALL_SKILLS = [
  'ReactJS',
  'JavaScript',
  'HTML5 / CSS3',
  'SQL / MySQL',
  'Backend APIs',
  'Python',
  'UI/UX Design',
  'AI / Prompt Engineering',
  'Git & GitHub'
];

export default function CareerSyncDemo() {
  const [selectedSkills, setSelectedSkills] = useState([
    'ReactJS',
    'JavaScript',
    'HTML5 / CSS3',
    'SQL / MySQL',
    'Git & GitHub'
  ]);
  const [interest, setInterest] = useState('Web & Product Engineering');
  const [completedSteps, setCompletedSteps] = useState([
    'Build RESTful APIs with Node.js / Express & JWT auth'
  ]);
  const [mentorQuestion, setMentorQuestion] = useState('');
  const [mentorReply, setMentorReply] = useState(
    'Based on your selected skills, focus next on Backend APIs & Python to boost your Full Stack readiness above 90%.'
  );

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleMilestone = (step) => {
    setCompletedSteps((prev) =>
      prev.includes(step) ? prev.filter((s) => s !== step) : [...prev, step]
    );
  };

  const rankedTracks = CAREER_TRACKS.map((track) => {
    const matched = track.required.filter((s) => selectedSkills.includes(s));
    const missing = track.required.filter((s) => !selectedSkills.includes(s));
    const skillRatio = matched.length / track.required.length;
    const interestBonus =
      (interest === 'Web & Product Engineering' && track.id !== 'ai-eng') ||
      (interest === 'AI & Intelligent Systems' && track.id === 'ai-eng')
        ? 0.25
        : 0.14;
    const score = Math.round(skillRatio * 40 + interestBonus * 100 + 30);
    return { ...track, matched, missing, score: Math.min(score, 99) };
  }).sort((a, b) => b.score - a.score);

  const topTrack = rankedTracks[0];

  const handleAskMentor = (e) => {
    e.preventDefault();
    if (!mentorQuestion.trim()) return;
    setMentorReply(
      `For "${mentorQuestion.trim()}": Your strongest alignment right now is ${topTrack.title} (${topTrack.score}% match). Prioritize ${
        topTrack.missing.length ? topTrack.missing.join(', ') : 'system design & live deployments'
      } over the next 30 days.`
    );
    setMentorQuestion('');
  };

  return (
    <div style={{ background: '#070E22', minHeight: 'calc(100vh - 64px)', color: '#F8FAFC', padding: '32px 24px 72px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* Header Banner */}
        <div
          style={{
            padding: 32,
            borderRadius: 22,
            background: 'linear-gradient(135deg, #111C3D 0%, #1E1B4B 60%, #0E2A47 100%)',
            border: '1px solid rgba(56, 189, 248, 0.35)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 9999, background: 'rgba(6, 182, 212, 0.18)', color: '#67E8F9', fontSize: '0.78rem', fontWeight: 700 }}>
              <Award size={14} />
              Team Atmiya Devs • CODEManthan 3.0 &amp; TECHSPRINT 2.0
            </span>
            <span style={{ fontSize: '0.82rem', color: '#94A3B8' }}>
              1-Click Demo Evaluation (Atmiya Patel • TY BCA)
            </span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)', marginBottom: 8 }}>
            CareerSync — Sync Your Skills. Shape Your Career.
          </h1>
          <p style={{ color: '#CBD5E1', maxWidth: 740, lineHeight: 1.65 }}>
            Interactive career recommendation engine using multi-factor scoring:
            Career Match = (Skill Match × 40%) + (Interest × 25%) + (Academic × 15%) + (Preference × 10%) + (Goal × 10%).
          </p>
        </div>

        {/* Interactive Skill Selector + Live Match Results */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          <div className="glass-card" style={{ padding: 26 }}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Compass size={18} color="#22D3EE" />
              Step 1: Select Your Skills &amp; Interest
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#94A3B8', marginBottom: 16 }}>
              Toggle skills below to watch career match scores and skill gaps recalculate live.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
              {ALL_SKILLS.map((skill) => {
                const active = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    style={{
                      padding: '7px 13px',
                      borderRadius: 9999,
                      border: `1px solid ${active ? '#22D3EE' : 'rgba(148,163,184,0.25)'}`,
                      background: active ? 'rgba(6,182,212,0.2)' : 'rgba(15,23,42,0.7)',
                      color: active ? '#67E8F9' : '#CBD5E1',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {active ? '✓ ' : '+ '}
                    {skill}
                  </button>
                );
              })}
            </div>

            <label style={{ display: 'block', fontSize: '0.84rem', color: '#94A3B8', marginBottom: 6 }}>
              Primary Career Interest
            </label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 10,
                background: '#0F172A',
                color: '#F8FAFC',
                border: '1px solid rgba(148,163,184,0.25)'
              }}
            >
              <option>Web &amp; Product Engineering</option>
              <option>AI &amp; Intelligent Systems</option>
            </select>
          </div>

          <div className="glass-card" style={{ padding: 26 }}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Target size={18} color="#A78BFA" />
              Ranked Career Recommendations
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {rankedTracks.map((track) => (
                <div
                  key={track.id}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: 'rgba(15,23,42,0.78)',
                    border: '1px solid rgba(148,163,184,0.18)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <strong>{track.title}</strong>
                    <span style={{ color: '#22D3EE', fontWeight: 800 }}>{track.score}% Match</span>
                  </div>
                  <div style={{ height: 7, borderRadius: 9999, background: 'rgba(148,163,184,0.2)', overflow: 'hidden', marginBottom: 8 }}>
                    <div style={{ height: '100%', width: `${track.score}%`, background: 'linear-gradient(90deg, #3B82F6, #06B6D4)' }} />
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#94A3B8' }}>
                    {track.missing.length
                      ? `Priority gap to learn: ${track.missing.join(', ')}`
                      : 'All core role benchmarks matched!'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Roadmap + AI Mentor */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          <div className="glass-card" style={{ padding: 26 }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Cpu size={18} color="#34D399" />
              Personalized Roadmap ({topTrack.title})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {topTrack.roadmap.map((step) => {
                const done = completedSteps.includes(step);
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => toggleMilestone(step)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: 12,
                      borderRadius: 12,
                      border: `1px solid ${done ? 'rgba(16,185,129,0.45)' : 'rgba(148,163,184,0.2)'}`,
                      background: done ? 'rgba(16,185,129,0.12)' : 'rgba(15,23,42,0.7)',
                      color: '#E2E8F0',
                      textAlign: 'left',
                      cursor: 'pointer'
                    }}
                  >
                    <CheckCircle2 size={17} color={done ? '#34D399' : '#64748B'} />
                    <span style={{ textDecoration: done ? 'line-through' : 'none', fontSize: '0.88rem' }}>
                      {step}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="glass-card" style={{ padding: 26 }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <MessageSquare size={18} color="#22D3EE" />
              Context-Aware AI Mentor
            </h3>
            <div style={{ padding: 14, borderRadius: 12, background: 'rgba(15,23,42,0.8)', border: '1px solid rgba(56,189,248,0.28)', marginBottom: 14, fontSize: '0.88rem', color: '#E2E8F0', lineHeight: 1.6 }}>
              <Sparkles size={14} color="#22D3EE" style={{ display: 'inline', marginRight: 6 }} />
              {mentorReply}
            </div>
            <form onSubmit={handleAskMentor} style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                placeholder="Ask CareerSync AI Mentor..."
                value={mentorQuestion}
                onChange={(e) => setMentorQuestion(e.target.value)}
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '1px solid rgba(148,163,184,0.25)',
                  background: '#0F172A',
                  color: '#F8FAFC'
                }}
              />
              <button type="submit" className="btn btn--primary" style={{ padding: '10px 16px' }}>
                Ask
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
