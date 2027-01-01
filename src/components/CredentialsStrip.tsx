import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Code2,
  GraduationCap,
  Users,
} from 'lucide-react';
import { CREDENTIALS, type CredentialItem } from '../data/profile';
import { SectionHeader } from './SectionHeader';

function getTagIcon(tag: CredentialItem['tag']) {
  switch (tag) {
    case 'Award':
      return Award;
    case 'Achievement':
      return Code2;
    case 'Education':
      return GraduationCap;
    case 'Certification':
      return BadgeCheck;
    case 'Leadership':
      return Users;
  }
}

export function CredentialsStrip() {
  const featured = CREDENTIALS.slice(0, 2);
  const secondary = CREDENTIALS.slice(2);

  return (
    <section id="credentials" className="py-12 sm:py-16 scroll-mt-20">
      <SectionHeader
        index="04"
        eyebrow="More"
        title="Awards, DSA & education."
        description="A few milestones outside day-to-day work."
      />

      {/* Top Row: Award & 600+ DSA Achievement (2-column feature strip) */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {featured.map((item) => {
          const Icon = getTagIcon(item.tag);
          return (
            <article
              key={item.id}
              className="chassis-card flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.tag}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] leading-[1.2] text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                  {item.org}
                </p>
                <p className="mt-3 text-[13.5px] sm:text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>

              {item.links && item.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
                  {item.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hardware-key inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 text-[12.5px] font-semibold text-[var(--ink)]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom Row: Education, Certification, Leadership */}
      <div className="mt-4 sm:mt-5 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
        {secondary.map((item) => {
          const Icon = getTagIcon(item.tag);
          return (
            <article
              key={item.id}
              className="chassis-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                    <Icon className="h-3 w-3 text-[var(--accent-text)]" aria-hidden="true" />
                    {item.tag}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-[17px] font-bold tracking-[-0.015em] leading-[1.25] text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                  {item.org}
                </p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>

              {item.links && item.links.length > 0 && (
                <div className="mt-4 border-t border-[var(--line)] pt-3">
                  {item.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[12px] font-semibold text-[var(--accent-text)] hover:underline"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
