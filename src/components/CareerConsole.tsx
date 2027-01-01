import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Building2, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/profile';
import { SectionHeader } from './SectionHeader';

interface CareerConsoleProps {
  activeCompanyId: string;
  onSelectCompany: (id: string) => void;
}

export function CareerConsole({
  activeCompanyId,
  onSelectCompany,
}: CareerConsoleProps) {
  const reducedMotion = useReducedMotion();
  const activeExp =
    EXPERIENCES.find((exp) => exp.id === activeCompanyId) ?? EXPERIENCES[0];

  return (
    <section id="experience" className="py-12 sm:py-16 scroll-mt-20">
      <SectionHeader
        index="02"
        eyebrow="Experience"
        title="Where I’ve worked."
        description="Full-stack and frontend work across hospitality tech, ad-tech, and SaaS teams."
        rightSlot={
          <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink-secondary)]">
            <span>2023 – PRESENT</span>
          </span>
        }
      />

      {/* 3-Equal-Button Company Switcher Console */}
      <div
        role="tablist"
        aria-label="Select company experience"
        className="chassis-card mb-5 grid grid-cols-3 gap-1.5 rounded-2xl p-1.5"
      >
        {EXPERIENCES.map((exp) => {
          const isActive = exp.id === activeExp.id;
          return (
            <button
              key={exp.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`career-panel-${exp.id}`}
              id={`career-tab-${exp.id}`}
              onClick={() => onSelectCompany(exp.id)}
              className={`relative flex min-h-[54px] flex-col items-center justify-center rounded-xl px-2 sm:px-4 py-2 text-center transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--ink)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="career-switcher-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-xl border border-[var(--accent-border)] bg-[var(--surface-subtle)]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5 font-display text-[13px] sm:text-[15px] font-bold tracking-[-0.01em]">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                    isActive ? 'bg-[var(--accent)]' : 'bg-[var(--line-strong)]'
                  }`}
                  aria-hidden="true"
                />
                <span className="sm:hidden">{exp.shortName}</span>
                <span className="hidden sm:inline">
                  {exp.id === 'sincro' ? 'Sincro (DealerOn)' : exp.company}
                </span>
              </span>
              <span className="relative z-10 mt-0.5 hidden sm:block font-mono text-[10px] text-[var(--ink-muted)]">
                {exp.period}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Company Console Readout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeExp.id}
          role="tabpanel"
          id={`career-panel-${activeExp.id}`}
          aria-labelledby={`career-tab-${activeExp.id}`}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="chassis-card rounded-2xl p-5 sm:p-7"
        >
          {/* Header Grid */}
          <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-5 md:flex-row md:items-start md:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeExp.domain}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--ink)]">
                {activeExp.role}
              </h3>
              <p className="text-[15px] font-semibold text-[var(--ink-secondary)]">
                {activeExp.company}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 md:flex-col md:items-end font-mono text-[11px] text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1 font-semibold text-[var(--ink)]">
                <Calendar className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                {activeExp.period}
              </span>
              <span className="inline-flex items-center gap-1.5 px-1 py-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {activeExp.location}
              </span>
            </div>
          </div>

          {/* Role Progression Badge Track (Maxxton: Trainee -> Technology Engineer) */}
          {activeExp.progression && activeExp.progression.length > 0 && (
            <div className="mt-5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3.5 sm:p-4">
              <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                ROLE PROGRESSION
              </p>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                {[...activeExp.progression].reverse().map((step, idx, arr) => {
                  const isCurrent = idx === arr.length - 1;
                  return (
                    <div key={step.title} className="flex items-center gap-2.5">
                      <div
                        className={`rounded-lg border px-3 py-2 ${
                          isCurrent
                            ? 'border-[var(--accent)] bg-[var(--surface)]'
                            : 'border-[var(--line)] bg-[var(--surface)]/80'
                        }`}
                      >
                        <p className="text-[13px] font-bold text-[var(--ink)]">
                          {step.title}
                        </p>
                        <p className="font-mono text-[10px] text-[var(--ink-muted)]">
                          {step.period} · {step.workMode}
                        </p>
                      </div>
                      {idx < arr.length - 1 && (
                        <ArrowRight
                          className="hidden sm:block h-4 w-4 shrink-0 text-[var(--accent-text)]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Summary */}
          <p className="mt-5 text-[14px] sm:text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
            {activeExp.summary}
          </p>

          {/* Metric-Tagged Engineering Rows */}
          <div className="mt-5 divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)]">
            {activeExp.highlights.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 gap-2 p-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:p-4"
              >
                <div className="sm:col-span-3">
                  {item.metric && (
                    <span className="inline-flex items-center rounded-md border border-[var(--line-strong)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                      {item.metric}
                    </span>
                  )}
                </div>
                <p className="sm:col-span-9 text-[13.5px] sm:text-[14px] leading-relaxed text-[var(--ink)]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Tech Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              STACK:
            </span>
            {activeExp.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
