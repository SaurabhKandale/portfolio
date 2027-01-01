import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

interface LayoutMetrics {
  fullWidth: number;
  targetWidth: number;
  topPadX: number;
  floatPadX: number;
  floatHeight: number;
}

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
] as const;

const MORPH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [metrics, setMetrics] = useState<LayoutMetrics | null>(null);
  const [isResizing, setIsResizing] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const resizeTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const measure = () => {
      const headerEl = headerRef.current;
      const mainEl = document.getElementById('main-content');
      if (!headerEl) return;

      const fullWidth = headerEl.getBoundingClientRect().width;
      const vw = window.innerWidth;
      const fallbackGutter = vw >= 1024 ? 32 : vw >= 640 ? 24 : 16;

      let targetWidth = Math.min(fullWidth - fallbackGutter * 2, 1088);
      if (mainEl) {
        const mainStyle = window.getComputedStyle(mainEl);
        const padLeft = parseFloat(mainStyle.paddingLeft) || 0;
        const padRight = parseFloat(mainStyle.paddingRight) || 0;
        targetWidth = mainEl.getBoundingClientRect().width - padLeft - padRight;
      }

      targetWidth = Math.max(280, Math.min(fullWidth, targetWidth));
      const topPadX = Math.max(fallbackGutter, (fullWidth - targetWidth) / 2);
      const floatPadX = vw >= 640 ? 20 : 14;
      const floatHeight = vw >= 768 ? 56 : 58;

      setMetrics({
        fullWidth,
        targetWidth,
        topPadX,
        floatPadX,
        floatHeight,
      });
    };

    measure();

    const handleResize = () => {
      setIsResizing(true);
      measure();
      if (resizeTimerRef.current !== null) {
        window.clearTimeout(resizeTimerRef.current);
      }
      resizeTimerRef.current = window.setTimeout(() => {
        setIsResizing(false);
      }, 120);
    };

    const observer = new ResizeObserver(handleResize);
    if (headerRef.current) observer.observe(headerRef.current);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      if (resizeTimerRef.current !== null) {
        window.clearTimeout(resizeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 56) return true;
        if (prev && y < 24) return false;
        return prev;
      });
      if (y < 160) {
        setActiveId('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveId('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const morphTransition =
    prefersReducedMotion || isResizing
      ? { duration: 0.01 }
      : { duration: 0.58, ease: MORPH_EASE };

  return (
    <header
      ref={headerRef}
      className="no-print sticky top-0 z-40 h-16 w-full pointer-events-none"
    >
      <motion.div
        initial={false}
        animate={{
          width: metrics ? (scrolled ? metrics.targetWidth : metrics.fullWidth) : '100%',
          y: scrolled ? 12 : 0,
          borderRadius: scrolled ? 16 : 0,
        }}
        transition={morphTransition}
        className="pointer-events-auto relative mx-auto will-change-transform"
      >
        {/* Top-of-page surface layer (cross-fades out smoothly on scroll) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: scrolled ? 0 : 1 }}
          transition={morphTransition}
          className="pointer-events-none absolute inset-0 rounded-[inherit] border-b border-[var(--line)] bg-[var(--glass-bg-top)] backdrop-blur-md backdrop-saturate-[1.2]"
        />

        {/* Floating frosted-glass surface layer (cross-fades in smoothly on scroll) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={morphTransition}
          className="pointer-events-none absolute inset-0 rounded-[inherit] border border-[var(--glass-border)] bg-[var(--glass-bg)] shadow-[var(--glass-shadow)] backdrop-blur-xl backdrop-saturate-[1.65]"
        />

        <motion.div
          initial={false}
          animate={{
            height: metrics ? (scrolled ? metrics.floatHeight : 64) : 64,
            paddingLeft: metrics ? (scrolled ? metrics.floatPadX : metrics.topPadX) : 16,
            paddingRight: metrics ? (scrolled ? metrics.floatPadX : metrics.topPadX) : 16,
          }}
          transition={morphTransition}
          className="relative z-10 flex items-center justify-between gap-3"
        >
          {/* Left: Hardware Badge + Name */}
          <a
            href="#top"
            onClick={() => {
              setMobileOpen(false);
              setActiveId('');
            }}
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 text-[var(--ink)]"
          >
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line-strong)] bg-[var(--surface)] px-2 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--ink)] shadow-[var(--shadow-key)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              SK
            </span>
            <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-[var(--ink)] truncate">
              {PROFILE.name}
            </span>
          </a>

          {/* Center: Desktop Anchor Nav */}
          <nav
            aria-label="Primary"
            className={`hidden md:flex items-center gap-1 rounded-full border border-[var(--line)] p-1 transition-colors duration-500 ${
              scrolled ? 'bg-[var(--surface)]/65' : 'bg-[var(--surface)]'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-[var(--surface-subtle)] border border-[var(--line)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden md:inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--surface)]/90 px-3.5 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] cursor-pointer"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            </button>

            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="hidden lg:inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)]/90 px-2.5 font-mono text-[11px] font-semibold text-[var(--ink-secondary)] shadow-[var(--shadow-key)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
            >
              <kbd className="font-mono">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Switch to Graphite dark mode' : 'Switch to Daylight alabaster mode'}
              title={theme === 'light' ? 'Anodized Graphite (Dark)' : 'Matte Alabaster (Light)'}
              className="inline-flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--surface)]/90 text-[var(--ink)] shadow-[var(--shadow-key)] transition-colors hover:border-[var(--ink)] cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--surface)]/90 text-[var(--ink)] shadow-[var(--shadow-key)] transition-colors hover:border-[var(--ink)] md:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </motion.div>

        {/* Mobile Drawer — zero ⌘K text, single Resume button, >= 44px touch targets */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: MORPH_EASE }}
              className={`relative z-10 overflow-hidden border-t border-[var(--line)] md:hidden ${
                scrolled
                  ? 'rounded-b-2xl bg-[var(--surface)]/90'
                  : 'bg-[var(--surface)]'
              }`}
            >
              <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
                {NAV_ITEMS.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[46px] items-center justify-between rounded-lg px-3 text-[15px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
                <div className="mt-2 border-t border-[var(--line)] pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenResume();
                    }}
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
                  >
                    <span>Resume</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
