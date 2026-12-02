import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { Github, Linkedin } from '../components/BrandIcons';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE } from '../data/profile';
import { submitContactMessage } from '../services/api';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const QUICK_TEMPLATES = [
  {
    label: 'Job / Internship',
    subject: 'Software Developer / AI-ML Opportunity',
    message:
      'Hi Talapala Partha Sarathi,\n\nWe reviewed your portfolio and projects and would like to discuss an opportunity with our engineering team. Please share your availability for a quick call.',
  },
  {
    label: 'Project Collaboration',
    subject: 'Python / AI-ML Project Collaboration',
    message:
      'Hi Talapala Partha Sarathi,\n\nI came across your work on LifeLedger AI and your GitHub projects. I would love to collaborate or discuss technical details with you.',
  },
  {
    label: 'Freelance / Web App',
    subject: 'Full-Stack Web / Mobile App Inquiry',
    message:
      'Hi Talapala Partha Sarathi,\n\nWe are looking for a developer to help build a full-stack application using Python/Django/React/Flutter and would like to discuss project scope.',
  },
];

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const applyTemplate = (template) => {
    setForm((prev) => ({
      ...prev,
      subject: template.subject,
      message: template.message,
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.subject;
      delete next.message;
      return next;
    });
  };

  const handleCopyEmail = async () => {
    if (!PROFILE.email) return;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard API restrictions
    }
  };

  const handleCopyPhone = async () => {
    if (!PROFILE.phone) return;
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Ignore clipboard API restrictions
    }
  };

  const handleCopyDraft = async () => {
    const formatted = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Ignore clipboard API restrictions
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', text: 'Please correct the highlighted fields below.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const response = await submitContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });

      if (response.unconfigured) {
        setStatus({
          type: 'unconfigured',
          text: 'Your message is validated and ready! Click "Open in Email App" below to send directly to talapalaparthasarathi9@gmail.com, or copy the message.',
        });
      } else {
        setStatus({
          type: 'success',
          text: response.message || 'Your message has been delivered. Thank you for reaching out!',
        });
        setForm(INITIAL_FORM);
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to send message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Open to software engineering internships, entry-level full-stack/Python roles, and AI/ML project collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div>
                <h3
                  className="text-lg font-bold text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {PROFILE.name}
                </h3>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                  Reach out directly via phone, email, GitHub, or the contact form.
                </p>
              </div>

              {/* Mobile / Phone */}
              {PROFILE.phone && (
                <div className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-[var(--text-muted)]">Mobile</div>
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                        className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-blue)] truncate block"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label="Copy mobile number"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] hover:border-[var(--accent-blue)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Email */}
              <div className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[var(--accent-blue)] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-[var(--text-muted)]">Email</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-blue)] truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] hover:border-[var(--accent-blue)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Repositories */}
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-lg bg-violet-500/10 border border-violet-500/20 text-[var(--accent-violet)] shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-[var(--text-muted)]">GitHub Repositories</div>
                    <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                      github.com/{PROFILE.githubUsername}?tab=repositories
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
              </a>

              {/* LinkedIn */}
              {PROFILE.linkedinUrl ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-[var(--text-muted)]">LinkedIn</div>
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        Connect on LinkedIn
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[var(--text-muted)]" />
                </a>
              ) : (
                <div className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] flex items-center gap-3 opacity-80">
                  <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">LinkedIn</div>
                    <div className="text-xs font-mono text-[var(--text-secondary)]">
                      Add LinkedIn profile URL in VITE_LINKEDIN_URL
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              {/* 1-Click Subject & Message Quick Templates */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
                  <span>Quick Topic Templates (Optional)</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.label}
                      type="button"
                      onClick={() => applyTemplate(tpl)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-blue)] transition-colors cursor-pointer"
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Recruiter / Hiring Manager Name"
                    className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2"
                  >
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="e.g., Software Developer Internship / Python Role"
                  className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none transition-colors"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share role details, interview availability, or project collaboration details..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Status Feedback */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="rounded-xl p-4 border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-300 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl p-4 border border-rose-500/30 bg-rose-500/10 text-sm text-rose-300 flex items-start gap-2.5"
                >
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div
                  role="status"
                  className="rounded-xl p-4 border border-blue-500/30 bg-blue-500/10 text-sm text-[var(--text-secondary)] space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="w-5 h-5 text-[var(--accent-blue)] shrink-0 mt-0.5" />
                    <span>{status.text}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] cursor-pointer"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy formatted message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-4 pt-1">
                <p className="text-xs font-mono text-[var(--text-muted)]">
                  {PROFILE.apiBaseUrl
                    ? 'Connected to FastAPI backend'
                    : PROFILE.formspreeEndpoint
                      ? 'Connected to Formspree endpoint'
                      : 'Validated form · Direct Email & API ready'}
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
