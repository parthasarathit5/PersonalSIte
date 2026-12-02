import { Download, Eye, FileText, Printer, UploadCloud } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE } from '../data/profile';

export function ResumeSection({ resumeAvailable, onOpenResume }) {
  return (
    <section
      id="resume"
      className="py-20 sm:py-24 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="Curriculum Vitae"
          description="Structured summary of education, internship experience, technical stack, and flagship engineering work."
        />

        <Reveal className="glass-card rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-500/25 text-[var(--accent-blue)]">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-[var(--text-primary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {PROFILE.name} — Software &amp; AI/ML Resume
                  </h3>
                  <p className="text-xs font-mono text-[var(--text-muted)]">
                    {resumeAvailable
                      ? 'PDF ready for download and inline preview'
                      : `Configured path: ${PROFILE.resumeUrl} (awaiting PDF upload)`}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                  <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Education
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] mt-1">
                    B.Tech in AI &amp; ML · SIMATS Chennai
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    Expected 2027 · CGPA 8.41 · 12th: Narayana Junior College (91%) · 10th: Macca High School (100%)
                  </div>
                </div>

                <div className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                  <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Experience
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] mt-1">
                    Spark AI Edutech Solutions
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    Python Developer / AI-ML Intern · 9 Months
                  </div>
                </div>

                <div className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                  <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Core Engineering Stack
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] mt-1">
                    Python, Django, FastAPI, React, PostgreSQL
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    Java, SQL, REST APIs, Git, Postman
                  </div>
                </div>

                <div className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                  <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Certifications &amp; Awards
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] mt-1">
                    Oracle Java · SQL · Leadership Excellence
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    Flagship: LifeLedger AI (ML + Full-Stack)
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              {resumeAvailable ? (
                <>
                  <a
                    href={PROFILE.resumeUrl}
                    download="TALAPALA_PARTHA_SARATHI_Resume.pdf"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-600/20 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume (PDF)</span>
                  </a>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Preview PDF Inline</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>Resume Setup &amp; Request</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => window.print()}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer print:hidden"
              >
                <Printer className="w-4 h-4" />
                <span>Print Neat Portfolio Summary</span>
              </button>

              <p className="text-xs text-[var(--text-muted)] text-center leading-relaxed">
                Replaceable anytime by dropping your PDF at{' '}
                <code className="font-mono text-[var(--text-secondary)]">
                  frontend/public/resume.pdf
                </code>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

