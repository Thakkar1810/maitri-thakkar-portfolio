import './TechMarquee.css';

const TECH_ITEMS = [
  'ReactJS',
  'JavaScript (ES6+)',
  'HTML5',
  'CSS3',
  'PHP',
  'MySQL',
  'SQL',
  'Java',
  'Node.js',
  'Bootstrap',
  'OOP & DSA',
  'Git & GitHub',
  'VS Code',
  'Claude AI',
  'Responsive UI/UX'
];

export default function TechMarquee() {
  const doubled = [...TECH_ITEMS, ...TECH_ITEMS];

  return (
    <div className="marquee-band" aria-label="Technologies and Tools">
      <div className="marquee-track">
        {doubled.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-chip">
            <span className="marquee-dot" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
