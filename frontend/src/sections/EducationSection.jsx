import { Download, Eye, FileText, GraduationCap, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { EDUCATION } from '../data/education';
import { resolveAvailableDocument } from '../services/api';

export function EducationSection({ onSelectDocument }) {
  const [resolvedDocs, setResolvedDocs] = useState({});

  useEffect(() => {
    let mounted = true;

    Promise.all(
      EDUCATION.map(async (item) => {
        const doc = await resolveAvailableDocument(item.documentCandidates || []);
        return [item.id, doc];
      })
    ).then((entries) => {
      if (mounted) {
        setResolvedDocs(Object.fromEntries(entries));
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="education" className="py-20 sm:py-24 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation & credentials"
          description="Currently pursuing B.Tech in Artificial Intelligence & Machine Learning with verified academic records."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-[var(--border-strong)] space-y-6 max-w-4xl">
          {EDUCATION.map((item, idx) => {
            const doc = resolvedDocs[item.id];

            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full ring-4 ring-[var(--bg-primary)] ${
                      idx === 0
                        ? 'bg-gradient-to-r from-blue-500 to-violet-500'
                        : 'bg-[var(--border-strong)]'
                    }`}
                  />

                  <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono ${
                              item.status === 'Currently Pursuing'
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-subtle)]'
                            }`}
                          >
                            <GraduationCap className="w-3.5 h-3.5" />
                            {item.status}
                          </span>
                          <span className="text-xs font-mono text-[var(--text-muted)]">
                            {item.expectedCompletion}
                          </span>
                        </div>

                        <h3
                          className="text-lg sm:text-xl font-bold text-[var(--text-primary)]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {item.degree}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] mt-1">
                          {item.institution}
                        </p>
                      </div>

                      <div className="px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-right shrink-0">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          {item.scoreLabel}
                        </div>
                        <div
                          className="text-lg sm:text-xl font-extrabold text-[var(--accent-blue)]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {item.scoreValue}
                        </div>
                      </div>
                    </div>

                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-muted)]">
                        {item.highlights.map((hl) => (
                          <li key={hl}>• {hl}</li>
                        ))}
                      </ul>
                    )}

                    {/* Attached Academic Certificate / Marksheet */}
                    {doc && (
                      <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          {doc.kind === 'image' ? (
                            <img
                              src={doc.url}
                              alt={`${item.degree} certificate`}
                              className="w-16 h-12 rounded-lg object-cover border border-[var(--border-strong)] shrink-0"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-lg bg-blue-500/15 border border-blue-500/25 text-[var(--accent-blue)] flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5" />
                            </div>
                          )}
                          <div>
                            <div className="text-xs font-mono text-emerald-400">
                              Verified Document Attached
                            </div>
                            <div className="text-sm font-medium text-[var(--text-primary)]">
                              {item.expectedCompletion} Certificate / Marksheet
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 print:hidden">
                          <button
                            type="button"
                            onClick={() =>
                              onSelectDocument?.({
                                ...doc,
                                title: `${item.degree} (${item.expectedCompletion})`,
                                subtitle: `${item.institution} · ${item.scoreLabel}: ${item.scoreValue}`,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View</span>
                          </button>
                          <a
                            href={doc.url}
                            download
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-blue)]"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              onSelectDocument?.({
                                ...doc,
                                title: `${item.degree} (${item.expectedCompletion})`,
                                subtitle: `${item.institution} · ${item.scoreLabel}: ${item.scoreValue}`,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Print</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
