import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Lock,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Github } from '../components/BrandIcons';
import { ProjectVisual } from '../components/ProjectVisual';
import { PROJECTS } from '../data/projects';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent-blue)] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>

        <div className="glass-card rounded-2xl p-6 sm:p-10 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {project.featured && (
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/30">
                  Flagship Project
                </span>
              )}
              <span className="px-3 py-1 rounded-full text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                {project.category}
              </span>
            </div>

            <h1
              className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.title}
            </h1>
            <p className="mt-2 text-base sm:text-lg font-medium text-[var(--accent-blue)]">
              {project.subtitle}
            </p>
          </div>

          <ProjectVisual type={project.visualType} />

          <div className="space-y-4">
            <h2
              className="text-xl font-bold text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Overview
            </h2>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {project.longDescription}
            </p>
          </div>

          {/* Tech Stack */}
          <div>
            <h2
              className="text-sm font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3"
            >
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-mono border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <h2
              className="text-sm font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3"
            >
              Key Capabilities
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ML Architecture */}
          {project.mlPipeline && project.mlPipeline.length > 0 && (
            <div>
              <h2 className="text-sm font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[var(--accent-violet)]" />
                <span>Machine Learning Architecture</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.mlPipeline.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
                  >
                    <div className="text-xs font-mono text-[var(--accent-violet)]">
                      {item.technique}
                    </div>
                    <div className="text-base font-semibold text-[var(--text-primary)] mt-1">
                      {item.title}
                    </div>
                    <p className="text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* External Links */}
          <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View GitHub Repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-mono border border-[var(--border-subtle)] text-[var(--text-muted)] opacity-70 cursor-not-allowed"
              >
                <Lock className="w-4 h-4" />
                <span>{project.repoLabel || 'Repository Link Pending'}</span>
              </button>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all"
              >
                <span>Open Live Application</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-mono border border-[var(--border-subtle)] text-[var(--text-muted)] opacity-70 cursor-not-allowed"
              >
                <Lock className="w-4 h-4" />
                <span>Live URL Configurable</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
