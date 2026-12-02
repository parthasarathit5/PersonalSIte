import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Mail,
  Phone,
  Send,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { Github, Linkedin } from '../components/BrandIcons';
import { PROFILE } from '../data/profile';

const TERMINAL_TABS = [
  {
    id: 'ml',
    filename: 'lifeledger_ml.py',
    lines: [
      'from sklearn.ensemble import RandomForestClassifier, IsolationForest',
      'from sklearn.feature_extraction.text import TfidfVectorizer',
      '',
      'class ExpenseIntelligence:',
      '    def analyze_transaction(self, description: str, amount: float):',
      '        category = self.rf_pipeline.predict([description])[0]',
      '        anomaly_score = self.isolation_forest.decision_function([[amount]])',
      '        return {"category": category, "is_anomaly": anomaly_score[0] < 0}',
    ],
  },
  {
    id: 'api',
    filename: 'fastapi_service.py',
    lines: [
      'from fastapi import APIRouter, Depends',
      'from sqlalchemy.orm import Session',
      '',
      'router = APIRouter(prefix="/api/v1")',
      '',
      '@router.get("/health")',
      'def health_check(db: Session = Depends(get_db)):',
      '    return {"status": "operational", "engine": "PostgreSQL + FastAPI"}',
    ],
  },
];

const FLOATING_CHIPS = [
  { label: 'Python', icon: Code2, pos: '-top-3 -left-3 sm:-left-6', delay: 0 },
  { label: 'PostgreSQL', icon: Database, pos: 'top-1/2 -right-3 sm:-right-6', delay: 0.4 },
  { label: 'Scikit-learn', icon: Cpu, pos: '-bottom-3 left-6 sm:left-10', delay: 0.8 },
];

export function HeroSection({ onOpenResume }) {
  const [activeTab, setActiveTab] = useState('ml');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const currentTab = TERMINAL_TABS.find((t) => t.id === activeTab) || TERMINAL_TABS[0];

  const handleCopyEmail = async () => {
    if (!PROFILE.email) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 bg-grid-pattern"
    >
      {/* Subtle ambient background glow */}
      <div
        className="pointer-events-none absolute -top-28 left-1/4 w-[32rem] h-[32rem] rounded-full bg-blue-600/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-20 right-1/6 w-[28rem] h-[28rem] rounded-full bg-violet-600/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Avatar + Status Pill */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              {PROFILE.avatarImage ? (
                <img
                  src={PROFILE.avatarImage}
                  alt={PROFILE.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top border-2 border-blue-500/40 shadow-xl shadow-blue-600/20"
                />
              ) : (
                <div
                  aria-label={`${PROFILE.name} initials`}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-lg text-white bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 shadow-lg shadow-blue-600/25 border border-white/15"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {PROFILE.initials}
                </div>
              )}

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                <span>{PROFILE.currentStatus}</span>
              </div>
            </div>

            <h1
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.12]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Hi, I&apos;m{' '}
              <span className="text-gradient-accent block mt-1">
                {PROFILE.name}
              </span>
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-semibold text-[var(--text-secondary)]">
              {PROFILE.headline}
            </p>

            <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
              {PROFILE.heroIntro}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[var(--accent-blue)]" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social / Contact Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repos</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              {PROFILE.phone && (
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--accent-blue)]" />
                  <span>{PROFILE.phone}</span>
                </a>
              )}

              {PROFILE.linkedinUrl ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  title="LinkedIn URL configurable in .env"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn (Add URL)</span>
                </button>
              )}

              {PROFILE.email ? (
                <div className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="px-2.5 py-2 border-l border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Email Inquiry</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Right Developer Terminal Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl glass-card border border-[var(--border-strong)] p-1 bg-gradient-to-br from-blue-500/20 via-transparent to-violet-500/20">
              <div className="rounded-[14px] bg-[#0a0d16] text-slate-200 overflow-hidden">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-blue-400" />
                      workspace/portfolio
                    </span>
                  </div>
                </div>

                {/* File Switcher Tabs */}
                <div className="flex border-b border-white/10 bg-white/[0.02] px-3 pt-2 gap-1">
                  {TERMINAL_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3 py-1.5 rounded-t-lg text-xs font-mono transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-[#111629] text-blue-300 border-t border-x border-white/10'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tab.filename}
                    </button>
                  ))}
                </div>

                {/* Code Snippet */}
                <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto bg-[#111629]/70">
                  {currentTab.lines.map((line, index) => (
                    <div key={`${currentTab.id}-${index}`} className="flex gap-4">
                      <span className="select-none text-slate-600 w-4 text-right shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-slate-200 whitespace-pre">{line || ' '}</span>
                    </div>
                  ))}
                </div>

                {/* Runtime Output Footer */}
                <div className="px-4 py-3 border-t border-white/10 bg-black/30 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="text-emerald-400">● Stack: Python · Django · FastAPI · React</span>
                  <span>PostgreSQL</span>
                </div>
              </div>
            </div>

            {/* Subtle Floating Tech Chips */}
            {FLOATING_CHIPS.map(({ label, icon: ChipIcon, pos, delay }) => (
              <motion.div
                key={label}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  delay,
                  ease: 'easeInOut',
                }}
                className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-card bg-[var(--bg-elevated-solid)] border border-[var(--border-strong)] text-xs font-mono text-[var(--text-primary)] shadow-lg absolute ${pos}`}
              >
                <ChipIcon className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
                <span>{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
