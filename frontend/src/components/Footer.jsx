import { ExternalLink, Mail, Phone } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Github, Linkedin } from './BrandIcons';
import { NAV_ITEMS, PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (sectionId) => {
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-white bg-gradient-to-br from-blue-600 to-violet-600"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {PROFILE.initials}
              </span>
              <span
                className="text-base font-bold text-[var(--text-primary)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-[var(--text-muted)] max-w-sm">
              {PROFILE.headline}
            </p>
            <p className="mt-1.5 text-xs font-mono text-[var(--text-muted)]">
              {PROFILE.location} · {PROFILE.currentStatus}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Direct Contact */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Connect
            </h3>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repos</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              {PROFILE.phone && (
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>{PROFILE.phone}</span>
                </a>
              )}

              {PROFILE.email && (
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--accent-blue)]" />
                  <span>Email</span>
                </a>
              )}

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            &copy; {CURRENT_YEAR} {PROFILE.name}. Built with React, Tailwind CSS, and Framer Motion.
          </p>
          <p className="font-mono">Deployed cleanly · No fake metrics or credentials</p>
        </div>
      </div>
    </footer>
  );
}
