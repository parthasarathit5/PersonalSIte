import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full glass-card rounded-2xl p-8 sm:p-10 text-center">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-violet-500/15 border border-violet-500/30 text-[var(--accent-violet)] flex items-center justify-center mb-5">
          <Compass className="w-7 h-7" />
        </div>
        <div className="text-xs font-mono uppercase tracking-widest text-[var(--accent-blue)]">
          Error 404
        </div>
        <h1
          className="mt-2 text-3xl font-extrabold text-[var(--text-primary)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Page not found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
          The route you requested doesn&apos;t exist or has moved. Return to the main portfolio to
          explore projects, experience, and contact channels.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}

