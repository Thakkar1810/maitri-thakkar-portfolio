import { lazy, Suspense } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import HomePage from './pages/HomePage';

const ProjectDemoPage = lazy(() => import('./pages/ProjectDemoPage'));

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }} />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/demo/:projectId" element={<ProjectDemoPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </ThemeProvider>
  );
}
