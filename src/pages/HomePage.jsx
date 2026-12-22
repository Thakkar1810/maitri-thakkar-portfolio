import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS } from '../components/Navbar/Navbar';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Statistics from '../components/Statistics/Statistics';
import Loader from '../components/Loader/Loader';
import ParticleBackground from '../components/Effects/ParticleBackground';
import TechMarquee from '../components/Effects/TechMarquee';
import { BackToTop, CustomCursor, QuickDock, ScrollProgress } from '../components/Effects/Effects';
import { useActiveSection } from '../hooks/useActiveSection';
import { personalInfo } from '../data/personalInfo';
import { checkAssetExists, scrollToSection } from '../utils/scrollUtils';

const About = lazy(() => import('../components/About/About'));
const Skills = lazy(() => import('../components/Skills/Skills'));
const WhatIBuild = lazy(() => import('../components/WhatIBuild/WhatIBuild'));
const Projects = lazy(() => import('../components/Projects/Projects'));
const Experience = lazy(() => import('../components/Experience/Experience'));
const Certifications = lazy(() => import('../components/Certifications/Certifications'));
const Education = lazy(() => import('../components/Education/Education'));
const Resume = lazy(() => import('../components/Resume/Resume'));
const Contact = lazy(() => import('../components/Contact/Contact'));
const Footer = lazy(() => import('../components/Footer/Footer'));
const Terminal = lazy(() => import('../components/Terminal/Terminal'));
const CommandPalette = lazy(() => import('../components/CommandPalette/CommandPalette'));

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function HomePage() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [resumeNotice, setResumeNotice] = useState('');

  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const timer = setTimeout(() => setLoaderDone(true), 520);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleViewResume = useCallback(async () => {
    setResumeNotice('');
    const exists = await checkAssetExists(personalInfo.resume.path);
    if (!exists) {
      setResumeNotice(
        `Resume PDF not found at "${personalInfo.resume.path}". Place your PDF inside public/resume/${personalInfo.resume.fileName} to enable live preview.`
      );
      scrollToSection('resume');
      return;
    }
    window.open(personalInfo.resume.path, '_blank', 'noopener,noreferrer');
  }, []);

  const handleDownloadResume = useCallback(async () => {
    setResumeNotice('');
    const exists = await checkAssetExists(personalInfo.resume.path);
    if (!exists) {
      setResumeNotice(
        `Resume PDF not found at "${personalInfo.resume.path}". Place your PDF inside public/resume/${personalInfo.resume.fileName} to enable download.`
      );
      scrollToSection('resume');
      return;
    }

    const link = document.createElement('a');
    link.href = personalInfo.resume.path;
    link.download = personalInfo.resume.fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, []);

  return (
    <>
      <Loader isDone={loaderDone} />
      <ScrollProgress />
      <ParticleBackground />
      <CustomCursor />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content">
        <Hero
          onResumeDownload={handleDownloadResume}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <TechMarquee />
        <Statistics />

        <Suspense fallback={<div style={{ minHeight: 160 }} />}>
          <About />
          <Skills />
          <WhatIBuild />
          <Projects
            externalProjectId={selectedProjectId}
            onClearExternalProject={() => setSelectedProjectId(null)}
          />
          <Experience />
          <Certifications />
          <Education />
          <Resume
            onViewResume={handleViewResume}
            onDownloadResume={handleDownloadResume}
            resumeMissingNotice={resumeNotice}
          />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
        <Terminal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onViewResume={handleViewResume}
        />
        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenTerminal={() => setTerminalOpen(true)}
          onViewResume={handleViewResume}
          onOpenProject={(id) => setSelectedProjectId(id)}
        />
      </Suspense>

      <QuickDock
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <BackToTop />
    </>
  );
}
