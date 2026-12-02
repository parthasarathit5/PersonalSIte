import { Layers } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ABOUT_CONTENT } from '../data/profile';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering practical software & intelligent systems"
          description="Combining backend architecture, database design, and applied machine learning to solve real-world problems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <Reveal className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            {ABOUT_CONTENT.summary.map((paragraph, index) => (
              <p
                key={index}
                className="text-base text-[var(--text-secondary)] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {ABOUT_CONTENT.highlights.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.06}>
                <div className="glass-card glass-card-hover rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[var(--accent-blue)] shrink-0">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      {item.label}
                    </div>
                    <div
                      className="text-base font-bold text-[var(--text-primary)] mt-0.5"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.value}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">{item.detail}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

