import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

export function InitialLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, prefersReduced ? 50 : 420);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-primary)] pointer-events-none"
        >
          <div className="flex flex-col items-center gap-3">
            <motion.div
              initial={{ scale: 0.9, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg tracking-tight text-white bg-gradient-to-br from-blue-600 to-violet-600 shadow-lg shadow-violet-600/25"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {PROFILE.initials}
            </motion.div>
            <div className="w-24 h-1 rounded-full overflow-hidden bg-[var(--border-subtle)]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-blue-500 to-violet-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

