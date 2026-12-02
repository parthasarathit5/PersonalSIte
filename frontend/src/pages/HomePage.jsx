import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { DocumentModal } from '../components/DocumentModal';
import { ProjectModal } from '../components/ProjectModal';
import { AboutSection } from '../sections/AboutSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { ContactSection } from '../sections/ContactSection';
import { EducationSection } from '../sections/EducationSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { GitHubSection } from '../sections/GitHubSection';
import { HeroSection } from '../sections/HeroSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ResumeSection } from '../sections/ResumeSection';
import { SkillsSection } from '../sections/SkillsSection';

export function HomePage({ resumeAvailable, onOpenResume }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [location.hash]);

  return (
    <>
      <HeroSection onOpenResume={onOpenResume} />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection onSelectProject={setSelectedProject} />
      <EducationSection onSelectDocument={setSelectedDocument} />
      <CertificationsSection onSelectDocument={setSelectedDocument} />
      <GitHubSection />
      <ResumeSection resumeAvailable={resumeAvailable} onOpenResume={onOpenResume} />
      <ContactSection />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <DocumentModal
        doc={selectedDocument}
        onClose={() => setSelectedDocument(null)}
      />
    </>
  );
}

