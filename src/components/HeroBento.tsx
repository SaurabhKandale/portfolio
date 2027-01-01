import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useClipboard } from '../hooks/useClipboard';
import { HeroComposition } from './HeroComposition';

export function HeroBento() {
  const reducedMotion = useReducedMotion();
  const { copied, copy } = useClipboard();

  return (
    <section id="top" className="pt-8 sm:pt-12 lg:pt-14 pb-10 sm:pb-14 lg:pb-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
        {/* LEFT 6 COLS: Concise Full-Stack Intro — exact matched height with right half */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-w-0 flex-col justify-between lg:col-span-6"
        >
          <div>
            {/* Personal Avatar & Role Pill */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-3.5 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] py-1.5 pr-4 pl-1.5 shadow-[0_6px_18px_-10px_rgba(17,18,20,0.16)] transition-all hover:border-[var(--accent)]"
            >
              <span className="relative block h-11 w-11 shrink-0">
                <img
                  src="/saurabh-avatar.jpg"
                  alt="Saurabh Kandale"
                  width={44}
                  height={44}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full rounded-full border border-[var(--line)] object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-[var(--surface)] bg-[var(--status-ok)]"
                />
              </span>
              <span className="flex flex-col text-left leading-tight">
                <span className="font-display text-[13.5px] font-bold tracking-[-0.01em] text-[var(--ink)]">
                  {PROFILE.name}
                </span>
                <span className="mt-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                  Technology Engineer @ Maxxton · Pune
                </span>
              </span>
            </a>

            {/* Clear, Human Full-Stack Headline */}
            <h1 className="mt-6 font-display text-[2.35rem] sm:text-[3.1rem] lg:text-[3.25rem] xl:text-[3.7rem] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--ink)]">
              Building fast,{' '}
              <span className="text-[var(--accent-text)]">reliable full-stack</span> web apps.
            </h1>

            {/* Short, Direct Human Bio */}
            <p className="mt-5 max-w-xl text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[var(--ink-secondary)]">
              I’m <strong className="font-semibold text-[var(--ink)]">{PROFILE.name}</strong> — a full-stack engineer working across React, Next.js, TypeScript, Node.js, MongoDB, and SQL. Currently at Maxxton Software, previously at Sincro and BHyve.
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-7 text-sm font-semibold text-[var(--accent-ink)] shadow-[0_10px_24px_-10px_var(--accent)] transition-all hover:bg-[var(--accent-hover)]"
              >
                <span>See Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => copy(PROFILE.email)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--status-ok)]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                    <span className="truncate max-w-[215px] sm:max-w-none">{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Inline Developer Links anchored flush with bottom edge */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--line)] pt-4 text-[13.5px] font-semibold text-[var(--ink-secondary)]">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
            >
              <Code2 className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
              <span>LeetCode (600+)</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT 6 COLS: Full-Stack (Backend + Frontend) Interactive Visual (Desktop only) */}
        <div className="hidden min-w-0 flex-col lg:col-span-6 lg:flex">
          <HeroComposition />
        </div>
      </div>
    </section>
  );
}
