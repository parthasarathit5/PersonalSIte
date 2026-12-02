import { Reveal } from './Reveal';

export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-2xl mb-12 ${alignment}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-3 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent-violet)] ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)]" aria-hidden="true" />
          {eyebrow}
        </div>
      )}
      <h2
        className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}

