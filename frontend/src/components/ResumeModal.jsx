import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Info, Mail, X } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PROFILE } from '../data/profile';

export function ResumeModal({ open, resumeAvailable, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handleRequestViaContact = () => {
    onClose();
    if (location.pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl glass-card bg-[var(--bg-elevated-solid)] border border-[var(--border-strong)] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="absolute top-4 right-4 p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 pr-10">
              <div className="p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/25 text-[var(--accent-blue)]">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3
                  id="resume-modal-title"
                  className="text-xl font-bold text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Resume — {PROFILE.name}
                </h3>
                <p className="text-xs font-mono text-[var(--text-muted)]">
                  Path: {PROFILE.resumeUrl}
                </p>
              </div>
            </div>

            {resumeAvailable ? (
              <div className="mt-5 space-y-4">
                <div className="h-[58vh] w-full rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-black/20">
                  <iframe
                    title={`${PROFILE.name} Resume PDF`}
                    src={PROFILE.resumeUrl}
                    className="w-full h-full"
                  />
                </div>
                <div className="flex justify-end gap-3">
                  <a
                    href={PROFILE.resumeUrl}
                    download="TALAPALA_PARTHA_SARATHI_Resume.pdf"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl p-4 border border-blue-500/30 bg-blue-500/10 flex items-start gap-3">
                  <Info className="w-5 h-5 text-[var(--accent-blue)] shrink-0 mt-0.5" />
                  <div className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    <p className="font-semibold text-[var(--text-primary)]">
                      Resume PDF ready for upload
                    </p>
                    <p className="mt-1">
                      To keep portfolio credentials authentic, no fabricated PDF is bundled. Place
                      your official resume file at{' '}
                      <code className="px-1.5 py-0.5 rounded bg-black/25 font-mono text-xs">
                        frontend/public/resume.pdf
                      </code>{' '}
                      to enable instant PDF preview and one-click download across the site.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl p-5 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] space-y-3 text-sm">
                  <div className="font-semibold text-[var(--text-primary)]">
                    Profile Summary Snapshot
                  </div>
                  <ul className="space-y-1.5 text-[var(--text-secondary)]">
                    <li>
                      <strong>Degree:</strong> B.Tech in AI &amp; ML, SIMATS Chennai (Expected 2027 ·
                      CGPA 8.41)
                    </li>
                    <li>
                      <strong>Experience:</strong> 9 months Internship at Spark AI Edutech Solutions
                      (Python Developer / AI-ML Intern)
                    </li>
                    <li>
                      <strong>Core Stack:</strong> Python, Django, FastAPI, PostgreSQL, React.js,
                      Scikit-learn, Java, SQL
                    </li>
                    <li>
                      <strong>Flagship Project:</strong> LifeLedger AI (Flutter, Django, PostgreSQL,
                      ML Pipelines)
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleRequestViaContact}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Request Resume via Contact</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

