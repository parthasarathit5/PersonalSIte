import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import { useEffect } from 'react';

export function DocumentModal({ doc, onClose }) {
  useEffect(() => {
    if (!doc) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [doc, onClose]);

  const handlePrintDocument = () => {
    if (!doc) return;
    if (doc.kind === 'pdf') {
      const win = window.open(doc.url, '_blank', 'noopener,noreferrer');
      if (win) {
        win.addEventListener('load', () => {
          try {
            win.print();
          } catch {
            // Browser PDF viewer handles print natively
          }
        });
      }
      return;
    }

    const printWin = window.open('', '_blank', 'width=900,height=700');
    if (!printWin) return;
    printWin.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${doc.title}</title>
          <style>
            body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; text-align: center; background: #fff; color: #111; }
            h2 { margin: 0 0 16px; font-size: 18px; }
            img { max-width: 100%; max-height: 88vh; object-fit: contain; border: 1px solid #ddd; }
            @media print { body { padding: 0; } h2 { margin-bottom: 12px; } }
          </style>
        </head>
        <body>
          <h2>${doc.title}</h2>
          <img src="${doc.url}" alt="${doc.title}" onload="window.print()" />
        </body>
      </html>
    `);
    printWin.document.close();
  };

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="document-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl glass-card bg-[var(--bg-elevated-solid)] border border-[var(--border-strong)] p-5 sm:p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close document preview"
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
                  id="document-modal-title"
                  className="text-lg sm:text-xl font-bold text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {doc.title}
                </h3>
                {doc.subtitle && (
                  <p className="text-xs font-mono text-[var(--text-muted)]">{doc.subtitle}</p>
                )}
              </div>
            </div>

            <div className="mt-5 h-[62vh] w-full rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-black/25 flex items-center justify-center">
              {doc.kind === 'pdf' ? (
                <iframe
                  title={doc.title}
                  src={doc.url}
                  className="w-full h-full"
                />
              ) : (
                <img
                  src={doc.url}
                  alt={doc.title}
                  className="max-w-full max-h-full object-contain"
                />
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={handlePrintDocument}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Neat Copy</span>
              </button>

              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-blue)]"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Full Tab</span>
              </a>

              <a
                href={doc.url}
                download
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

