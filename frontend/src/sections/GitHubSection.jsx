import {
  AlertCircle,
  ExternalLink,
  FolderGit2,
  GitFork,
  Star,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Github } from '../components/BrandIcons';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE } from '../data/profile';
import { FALLBACK_GITHUB_DATA, fetchGitHubShowcase } from '../services/github';

export function GitHubSection() {
  const [data, setData] = useState(FALLBACK_GITHUB_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchGitHubShowcase().then((result) => {
      if (mounted) {
        setData(result);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const profile = data.profile || FALLBACK_GITHUB_DATA.profile;
  const repos = data.repos || FALLBACK_GITHUB_DATA.repos;

  return (
    <section id="github" className="py-20 sm:py-24 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="GitHub Showcase"
          title="Open source & repositories"
          description="Public repositories fetched directly from GitHub with graceful rate-limit and offline fallbacks."
        />

        {/* GitHub Profile Banner */}
        <Reveal className="mb-8 glass-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={profile.login || PROFILE.githubUsername}
                className="w-14 h-14 rounded-2xl border border-[var(--border-strong)] object-cover"
              />
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white">
                <Github className="w-7 h-7" />
              </div>
            )}

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  className="text-xl font-bold text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  @{profile.login || PROFILE.githubUsername}
                </h3>
                {typeof profile.public_repos === 'number' && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                    {profile.public_repos} public repos
                  </span>
                )}
              </div>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                {profile.bio || PROFILE.headline}
              </p>
            </div>
          </div>

          <a
            href={PROFILE.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] transition-colors shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>View All Repositories</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        </Reveal>

        {data.notice && (
          <div className="mb-6 rounded-xl px-4 py-3 border border-amber-500/25 bg-amber-500/10 text-xs sm:text-sm text-amber-300 flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{data.notice}</span>
          </div>
        )}

        {/* Repository Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="glass-card rounded-2xl p-6 h-44 animate-pulse"
              >
                <div className="h-5 w-2/3 rounded bg-[var(--border-subtle)]" />
                <div className="mt-4 h-3 w-full rounded bg-[var(--border-subtle)]" />
                <div className="mt-2 h-3 w-4/5 rounded bg-[var(--border-subtle)]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.map((repo, idx) => (
              <Reveal key={repo.id} delay={idx * 0.04}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-full glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 text-[var(--accent-blue)]">
                        <FolderGit2 className="w-5 h-5 shrink-0" />
                        <h4
                          className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors break-all"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {repo.name}
                        </h4>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[var(--text-muted)] shrink-0 opacity-70 group-hover:opacity-100" />
                    </div>

                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                      {repo.description || 'Repository source code and project documentation.'}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--text-muted)]">
                    <div className="flex flex-wrap items-center gap-2">
                      {repo.language && (
                        <span className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                          {repo.language}
                        </span>
                      )}
                      {Array.isArray(repo.topics) &&
                        repo.topics.slice(0, 2).map((topic) => (
                          <span
                            key={topic}
                            className="px-2 py-0.5 rounded bg-violet-500/10 text-violet-300 border border-violet-500/20"
                          >
                            {topic}
                          </span>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                      {typeof repo.stargazers_count === 'number' && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5" />
                          {repo.stargazers_count}
                        </span>
                      )}
                      {typeof repo.forks_count === 'number' && (
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5" />
                          {repo.forks_count}
                        </span>
                      )}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
