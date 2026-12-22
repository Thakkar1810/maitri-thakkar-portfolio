import { featuredProjects } from './projects';
import { completedCertifications } from './certifications';
import { skillCategories } from './skills';

// All numbers are derived directly from actual portfolio records or configurable here.
const totalSkillsCount = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

export const statisticsConfig = [
  {
    id: 'projects',
    label: 'Academic & Practical Projects',
    value: featuredProjects.length,
    suffix: '',
    icon: 'FolderGit2',
    detail: 'RentLoop, Qwiksy, Shree Ram Flour Mill, Baklend Bakery, FreshCart, CareerSync & Smart Attendance'
  },
  {
    id: 'certifications',
    label: 'Technical Certifications',
    value: completedCertifications.length,
    suffix: '',
    icon: 'Award',
    detail: 'Bootcamps, AI Workshops & National Hackathon Recognition'
  },
  {
    id: 'technologies',
    label: 'Technologies Explored',
    value: totalSkillsCount,
    suffix: '+',
    icon: 'Layers',
    detail: 'Frontend, Backend, Databases, Concepts & AI Tools'
  },
  {
    id: 'hackathons',
    label: 'Hackathon Participation',
    value: 1,
    suffix: '',
    icon: 'Trophy',
    detail: 'CODEManthan 3.0 & TECHSPRINT 2.0 (National Level)'
  },
  {
    id: 'learning-years',
    label: 'Years of BCA Learning',
    value: 3,
    suffix: 'rd Yr',
    icon: 'GraduationCap',
    detail: '2024–2027 Cohort at NVPAS, CVM University'
  }
];
