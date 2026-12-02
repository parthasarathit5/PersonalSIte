import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { EXPERIENCES } from '../data/experience';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional industry experience"
          description="Hands-on engineering work developing Python applications, Django backends, REST APIs, and machine learning workflows."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-[var(--border-strong)] space-y-8 max-w-4xl">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08}>
              <div className="relative">
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 ring-4 ring-[var(--bg-primary)]"
                />

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-blue)] mb-2">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{exp.type}</span>
                      </div>
                      <h3
                        className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {exp.role}
                      </h3>
                      <p className="text-base font-semibold text-[var(--accent-violet)] mt-1">
                        {exp.organization}
                      </p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-1.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                        <Calendar className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
                        {exp.period || exp.duration}
                      </span>
                      {exp.period && (
                        <span className="text-xs font-mono text-[var(--text-muted)]">
                          {exp.duration}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

