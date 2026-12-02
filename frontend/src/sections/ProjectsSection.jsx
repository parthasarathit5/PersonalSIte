import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Eye,
  Filter,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Github } from '../components/BrandIcons';
import { ProjectVisual } from '../components/ProjectVisual';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE } from '../data/profile';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';

export function ProjectsSection({ onSelectProject }) {
  const [selectedTech, setSelectedTech] = useState('All');

  const filteredProjects = useMemo(() => {
    if (selectedTech === 'All') return PROJECTS;
    return PROJECTS.filter((project) =>
      project.technologies.some(
        (tech) => tech.toLowerCase() === selectedTech.toLowerCase()
      )
    );
  }, [selectedTech]);

  const flagshipProject = filteredProjects.find((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected engineering & AI/ML builds"
            description="Full-stack systems, machine learning models, and live web platforms synced with my GitHub repositories."
          />
          <a
            href={PROFILE.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] transition-colors shrink-0 self-start sm:self-auto mb-4 sm:mb-12"
          >
            <Github className="w-4 h-4" />
            <span>All GitHub Repositories</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        </div>

        {/* Interactive Technology Filter */}
        <Reveal className="mb-10 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] mr-1">
            <Filter className="w-3.5 h-3.5" />
            Filter:
          </span>
          {PROJECT_FILTERS.map((tech) => {
            const active = selectedTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                aria-pressed={active}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/20'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {tech}
              </button>
            );
          })}
        </Reveal>

        {/* Flagship Project Card (LifeLedger AI) */}
        {flagshipProject && (
          <motion.article
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-8 rounded-2xl glass-card glass-card-hover border border-violet-500/30 p-6 sm:p-8 relative overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-violet-600/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <ProjectVisual type={flagshipProject.visualType} />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/30">
                      <Sparkles className="w-3.5 h-3.5" />
                      Flagship Project
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                      {flagshipProject.category}
                    </span>
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {flagshipProject.title} – {flagshipProject.subtitle}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {flagshipProject.description}
                  </p>

                  {/* ML Models & Highlights */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {flagshipProject.mlPipeline.map((ml) => (
                      <div
                        key={ml.title}
                        className="rounded-xl p-3 border border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
                      >
                        <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--accent-violet)]">
                          <Cpu className="w-3.5 h-3.5" />
                          <span>{ml.technique}</span>
                        </div>
                        <div className="text-xs font-semibold text-[var(--text-primary)] mt-1">
                          {ml.title}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Key Features preview */}
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    {flagshipProject.features.slice(0, 6).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {flagshipProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(flagshipProject)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
                  </button>

                  {flagshipProject.githubUrl ? (
                    <a
                      href={flagshipProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  ) : (
                    <span
                      title="Source repository is currently private"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-mono border border-[var(--border-subtle)] text-[var(--text-muted)] opacity-80"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>{flagshipProject.repoLabel || 'Private Repository'}</span>
                    </span>
                  )}

                  {flagshipProject.liveUrl ? (
                    <a
                      href={flagshipProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span
                      title="Configure VITE_LIFELEDGER_LIVE_URL in .env when deployed"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-mono border border-[var(--border-subtle)] text-[var(--text-muted)] opacity-75"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Live URL Configurable</span>
                    </span>
                  )}

                  <Link
                    to={`/projects/${flagshipProject.slug}`}
                    className="ml-auto text-xs sm:text-sm font-semibold text-[var(--accent-blue)] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Full Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Projects Grid */}
        {secondaryProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <ProjectVisual type={project.visualType} compact />

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-[var(--accent-violet)]">
                      {project.category}
                    </span>
                  </div>

                  <h3
                    className="mt-1.5 text-xl font-bold text-[var(--text-primary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-muted)] mt-0.5">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {project.features.slice(0, 3).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-[var(--text-muted)]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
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

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Details</span>
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-blue)]"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Repository link will be added once published"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono border border-[var(--border-subtle)] text-[var(--text-muted)] opacity-65 cursor-not-allowed"
                      >
                        <Lock className="w-3 h-3" />
                        <span>Repo Pending</span>
                      </button>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                      >
                        <span>Live Web</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="text-xs font-semibold text-[var(--accent-blue)] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="glass-card rounded-2xl p-10 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No projects matched the selected technology filter.
            </p>
            <button
              type="button"
              onClick={() => setSelectedTech('All')}
              className="mt-4 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
