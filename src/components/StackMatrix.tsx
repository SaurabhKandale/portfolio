import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Info, Pin, X } from 'lucide-react';
import { SKILL_GROUPS } from '../data/profile';
import { SectionHeader } from './SectionHeader';

type FilterId = 'All' | 'Maxxton' | 'Sincro' | 'BHyve' | 'Personal';

const FILTERS: FilterId[] = ['All', 'Maxxton', 'Sincro', 'BHyve', 'Personal'];

const PERSONAL_ORIGINS = new Set([
  'Explify',
  'BridgeKit',
  'PCV & Co.',
  'Portfolio',
  '600+ LeetCode/GFG',
  'Daily Workflow',
]);

function matchesFilter(usedAt: string[], filter: FilterId): boolean {
  if (filter === 'All') return true;
  if (filter === 'Personal') {
    return usedAt.some((origin) => PERSONAL_ORIGINS.has(origin));
  }
  return usedAt.includes(filter);
}

interface PinnedSkill {
  name: string;
  usedAt: string[];
  level: 'core' | 'production' | 'familiar';
  groupTitle: string;
}

export function StackMatrix() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('All');
  const [pinned, setPinned] = useState<PinnedSkill | null>(null);

  const stats = useMemo(() => {
    let total = 0;
    let matched = 0;
    for (const group of SKILL_GROUPS) {
      for (const skill of group.skills) {
        total += 1;
        if (matchesFilter(skill.usedAt, activeFilter)) matched += 1;
      }
    }
    return { total, matched };
  }, [activeFilter]);

  return (
    <section id="stack" className="py-12 sm:py-16 scroll-mt-20">
      <SectionHeader
        index="03"
        eyebrow="Stack"
        title="Skills & tools."
        description="Filter by company or personal projects to see where I’ve used each tool."
        rightSlot={
          <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink-secondary)] tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>
              {stats.matched} / {stats.total}
            </span>
          </span>
        }
      />

      {/* Filter Bar + Pinned Inspector Strip */}
      <div className="chassis-card mb-5 rounded-2xl p-3 sm:p-4 space-y-3">
        <div
          role="group"
          aria-label="Filter skills by company"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative min-h-[44px] rounded-xl px-4 font-mono text-[12px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--accent-ink)]'
                    : 'border border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stack-filter-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-[var(--accent)]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Pinned "Shipped at:" Readout Bar — zero viewport overflow on 375px & desktop */}
        <div className="chassis-recess flex min-h-[46px] flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-[12.5px]">
          {pinned ? (
            <>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Pin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  {pinned.name}
                </span>
                <span className="text-[var(--ink-muted)]">·</span>
                <span className="text-[var(--ink-secondary)]">
                  <strong className="font-semibold text-[var(--ink)]">Shipped at:</strong>{' '}
                  {pinned.usedAt.join(' · ')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPinned(null)}
                aria-label="Clear pinned skill inspection"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2 text-[var(--ink-muted)]">
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Click any skill below to see where I’ve used it.</span>
            </div>
          )}
        </div>
      </div>

      {/* 4 Capability Groups Grid */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((group, groupIdx) => {
          const groupMatches = group.skills.filter((s) =>
            matchesFilter(s.usedAt, activeFilter),
          ).length;

          return (
            <div
              key={group.id}
              className="chassis-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-[var(--line)] pb-3.5">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      MODULE 0{groupIdx + 1}
                    </div>
                    <h3 className="mt-0.5 font-display text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-[12.5px] text-[var(--ink-secondary)]">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink-secondary)] tabular-nums">
                    {groupMatches}/{group.skills.length}
                  </span>
                </div>

                {/* Skill Chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isMatch = matchesFilter(skill.usedAt, activeFilter);
                    const isHighlighted = activeFilter !== 'All' && isMatch;
                    const isDimmed = activeFilter !== 'All' && !isMatch;
                    const isPinned = pinned?.name === skill.name;

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() =>
                          setPinned((prev) =>
                            prev?.name === skill.name
                              ? null
                              : { ...skill, groupTitle: group.title },
                          )
                        }
                        aria-pressed={isPinned}
                        title={`Shipped at: ${skill.usedAt.join(', ')}`}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                          isPinned
                            ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                            : isHighlighted
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)] font-semibold'
                              : isDimmed
                                ? 'border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink-muted)] opacity-35 hover:opacity-75'
                                : 'border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink)] hover:border-[var(--ink)]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            isPinned
                              ? 'bg-[var(--accent-ink)]'
                              : isHighlighted || skill.level === 'core'
                                ? 'bg-[var(--accent)]'
                                : 'bg-[var(--line-strong)]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
