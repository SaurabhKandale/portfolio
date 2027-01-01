import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { ThemeMode } from '../hooks/useTheme';

interface FooterProps {
  theme: ThemeMode;
}

export function Footer({ theme }: FooterProps) {
  return (
    <footer className="no-print mt-8 border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line-strong)] bg-[var(--surface-subtle)] px-2 py-1 font-mono text-[11px] font-semibold text-[var(--ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            SK
          </span>
          <span className="text-[13px] font-semibold text-[var(--ink)]">
            {PROFILE.name}
          </span>
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            · {PROFILE.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            {theme === 'light' ? 'Light' : 'Dark'} mode · React & TypeScript
          </span>

          <a
            href="#top"
            aria-label="Back to top"
            className="hardware-key inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 font-mono text-[11px] font-semibold text-[var(--ink)]"
          >
            <span>TOP</span>
            <ArrowUp className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
