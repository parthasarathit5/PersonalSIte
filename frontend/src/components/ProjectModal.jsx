import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Lock,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Github } from './BrandIcons';
import { ProjectVisual } from './ProjectVisual';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl glass-card bg-[var(--bg-elevated-solid)] border border-[var(--border-strong)] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {project.featured && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-violet-500/15 text-violet-400 border border-violet-500/30">
                    Flagship Project
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                  {project.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {project.title}
              </h3>
              <p className="text-sm text-[var(--accent-blue)] font-medium mt-1">
                {project.subtitle}
              </p>
            </div>

            <div className="mt-5">
              <ProjectVisual type={project.visualType} compact />
            </div>

            <p className="mt-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.longDescription}
            </p>

            {/* Technologies */}
            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                Key Features
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ML Pipeline */}
            {project.mlPipeline && project.mlPipeline.length > 0 && (
              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
                  Machine Learning Architecture
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.mlPipeline.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
                    >
                      <div className="text-xs font-mono text-[var(--accent-violet)]">
                        {item.technique}
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)] mt-0.5">
                        {item.title}
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Source</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm border border-[var(--border-subtle)] text-[var(--text-muted)] opacity-65 cursor-not-allowed"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{project.repoLabel || 'GitHub Link Pending'}</span>
                  </button>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm border border-[var(--border-subtle)] text-[var(--text-muted)] opacity-65 cursor-not-allowed"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Live URL Configurable</span>
                  </button>
                )}
              </div>

              <Link
                to={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-blue)] hover:underline"
              >
                <span>Open full case study</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
