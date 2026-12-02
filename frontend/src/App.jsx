import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { InitialLoader } from './components/InitialLoader';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { checkResumeAvailability } from './services/api';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [resumeAvailable, setResumeAvailable] = useState(false);

  useEffect(() => {
    let mounted = true;
    checkResumeAvailability().then((available) => {
      if (mounted) {
        setResumeAvailable(available);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <InitialLoader />
        <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenResume={() => setResumeModalOpen(true)}
          />

          <main id="main-content" className="flex-1">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    resumeAvailable={resumeAvailable}
                    onOpenResume={() => setResumeModalOpen(true)}
                  />
                }
              />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          <Footer />
          <BackToTop />

          <ResumeModal
            open={resumeModalOpen}
            resumeAvailable={resumeAvailable}
            onClose={() => setResumeModalOpen(false)}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
