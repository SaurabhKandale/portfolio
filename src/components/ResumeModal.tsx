import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Printer, X } from 'lucide-react';
import {
  CREDENTIALS,
  EXPERIENCES,
  IMPACT_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/profile';
import { useClipboard } from '../hooks/useClipboard';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { copied, copy } = useClipboard();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Printable Resume Sheet"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          {/* Sheet Container */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="print-only-sheet chassis-card relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl"
          >
            {/* Top Utility Bar (Hidden when printing) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span>RESUME SHEET · VERIFIED</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copy(PROFILE.email)}
                  className="hardware-key inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-[12px] font-semibold text-[var(--ink)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Copy Email</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-[12px] font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume sheet"
                  className="hardware-key inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div className="overflow-y-auto bg-[var(--surface)] p-5 sm:p-8 lg:p-10 space-y-6">
              {/* Resume Header */}
              <header className="border-b border-[var(--line-strong)] pb-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--ink)]">
                      {PROFILE.name}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[var(--accent-text)]">
                      {PROFILE.role} · {PROFILE.specialty}
                    </p>
                  </div>
                  <div className="space-y-0.5 font-mono text-[11px] text-[var(--ink-secondary)] sm:text-right">
                    <p>{PROFILE.location}</p>
                    <p>{PROFILE.email}</p>
                    <p>
                      <a
                        href={PROFILE.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        github.com/SaurabhKandale
                      </a>{' '}
                      ·{' '}
                      <a
                        href={PROFILE.socials.leetcode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        leetcode.com/ksaurabh09
                      </a>
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                  {PROFILE.bio}
                </p>
              </header>

              {/* Core Focus Areas */}
              <section>
                <h3 className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Core Engineering Focus
                </h3>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {IMPACT_METRICS.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] p-2.5"
                    >
                      <p className="font-display text-lg font-bold text-[var(--ink)]">
                        {m.value}
                      </p>
                      <p className="text-[11px] font-semibold text-[var(--ink-secondary)]">
                        {m.label}
                      </p>
                      <p className="font-mono text-[10px] text-[var(--ink-muted)]">
                        {m.company}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Work Experience */}
              <section className="space-y-4">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Experience
                </h3>
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="space-y-1.5 border-l-2 border-[var(--line-strong)] pl-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-[15px] font-bold text-[var(--ink)]">
                        {exp.role} — {exp.company}
                      </h4>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {exp.location} · {exp.domain}
                    </p>
                    <ul className="mt-1.5 space-y-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>
                          • {h.metric ? <strong className="text-[var(--ink)]">{h.metric}: </strong> : null}
                          {h.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              {/* Selected Projects */}
              <section className="space-y-3">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Selected Projects
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {PROJECTS.map((project) => (
                    <div
                      key={project.id}
                      className="rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-3.5"
                    >
                      <div className="flex items-baseline justify-between gap-1">
                        <h4 className="font-display text-[14px] font-bold text-[var(--ink)]">
                          {project.title}
                        </h4>
                        <span className="font-mono text-[10px] text-[var(--accent-text)]">
                          {project.badge}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] leading-relaxed text-[var(--ink-secondary)]">
                        {project.summary}
                      </p>
                      <p className="mt-2 font-mono text-[10px] text-[var(--ink-muted)]">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Skills & Credentials */}
              <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 border-t border-[var(--line)] pt-5">
                <div className="space-y-2.5">
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Technical Stack
                  </h3>
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.id} className="text-[12.5px] leading-relaxed">
                      <span className="font-semibold text-[var(--ink)]">{group.title}: </span>
                      <span className="text-[var(--ink-secondary)]">
                        {group.skills.map((s) => s.name).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Credentials &amp; Education
                  </h3>
                  {CREDENTIALS.map((cred) => (
                    <div key={cred.id} className="text-[12.5px] leading-relaxed">
                      <span className="font-semibold text-[var(--ink)]">{cred.title}</span>{' '}
                      <span className="text-[var(--ink-muted)]">({cred.org}, {cred.period})</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
