import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SKILL_CATEGORIES } from '../data/skills';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
};

const ACCENT_STYLES = {
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/25',
  cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
  violet: 'bg-violet-500/10 text-violet-400 border-violet-500/25',
  emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  purple: 'bg-purple-500/10 text-purple-400 border-purple-500/25',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, frameworks & ML toolkit"
          description="Core technologies used across web backends, relational databases, frontend interfaces, and machine learning pipelines."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const badgeStyle = ACCENT_STYLES[category.accent] || ACCENT_STYLES.blue;

            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="h-full glass-card glass-card-hover rounded-2xl p-6 flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`p-2.5 rounded-xl border ${badgeStyle}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3
                      className="text-lg font-bold text-[var(--text-primary)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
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

