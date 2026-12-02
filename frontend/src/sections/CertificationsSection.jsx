import {
  Award,
  BadgeCheck,
  Download,
  ExternalLink,
  Eye,
  FileText,
  ImageIcon,
  Lock,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { CERTIFICATIONS } from '../data/education';
import { resolveAvailableDocument } from '../services/api';

export function CertificationsSection({ onSelectDocument }) {
  const [resolvedDocs, setResolvedDocs] = useState({});

  useEffect(() => {
    let mounted = true;

    Promise.all(
      CERTIFICATIONS.map(async (cert) => {
        const candidates = [
          ...(cert.imageUrl ? [cert.imageUrl] : []),
          ...(cert.documentCandidates || []),
        ];
        const doc = await resolveAvailableDocument(candidates);
        return [cert.id, doc];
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
    <section
      id="certifications"
      className="py-20 sm:py-24 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Achievements"
          title="Verified credentials & recognition"
          description="Technical certifications and leadership honors. Uploaded certificates render directly here for recruiters and hiring teams."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => {
            const doc = resolvedDocs[cert.id];

            return (
              <Reveal key={cert.id} delay={idx * 0.06}>
                <article className="h-full glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    {/* Certificate Preview Slot */}
                    {doc?.kind === 'image' ? (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectDocument?.({
                            ...doc,
                            title: cert.title,
                            subtitle: cert.issuer,
                          })
                        }
                        className="mb-5 w-full rounded-xl overflow-hidden border border-[var(--border-subtle)] h-40 bg-black/20 group cursor-pointer block"
                      >
                        <img
                          src={doc.url}
                          alt={cert.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </button>
                    ) : doc?.kind === 'pdf' ? (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectDocument?.({
                            ...doc,
                            title: cert.title,
                            subtitle: cert.issuer,
                          })
                        }
                        className="mb-5 w-full rounded-xl border border-blue-500/30 bg-blue-500/10 h-40 flex flex-col items-center justify-center p-4 text-center hover:bg-blue-500/15 transition-colors cursor-pointer"
                      >
                        <FileText className="w-8 h-8 text-[var(--accent-blue)] mb-2" />
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                          PDF Certificate Attached
                        </span>
                        <span className="text-[11px] font-mono text-[var(--accent-blue)] mt-1">
                          Click to Preview &amp; Print
                        </span>
                      </button>
                    ) : (
                      <div className="mb-5 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] h-40 flex flex-col items-center justify-center p-4 text-center">
                        <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-[var(--accent-violet)] mb-2">
                          {cert.category === 'Achievement' ? (
                            <Award className="w-5 h-5" />
                          ) : (
                            <BadgeCheck className="w-5 h-5" />
                          )}
                        </div>
                        <span className="text-xs font-mono text-[var(--text-muted)] flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5" />
                          Certificate slot ready
                        </span>
                      </div>
                    )}

                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono bg-blue-500/10 text-[var(--accent-blue)] border border-blue-500/25 mb-2">
                      {cert.category}
                    </span>

                    <h3
                      className="text-lg font-bold text-[var(--text-primary)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {cert.title}
                    </h3>
                    <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                      {cert.issuer}
                    </p>
                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                    {doc ? (
                      <div className="flex items-center gap-2 print:hidden">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectDocument?.({
                              ...doc,
                              title: cert.title,
                              subtitle: cert.issuer,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View &amp; Print</span>
                        </button>
                        <a
                          href={doc.url}
                          download
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ) : null}

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--accent-blue)] hover:underline"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : !doc ? (
                      <button
                        type="button"
                        disabled
                        title="Drop certificate file in frontend/public/documents/ or set credentialUrl"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] opacity-75 cursor-not-allowed"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Credential URL configurable</span>
                      </button>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
