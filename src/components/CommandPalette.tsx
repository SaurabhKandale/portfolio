import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { EXPERIENCES, PROFILE, PROJECTS } from '../data/profile';
import type { ThemeMode } from '../hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onSelectProject: (id: string) => void;
  onSelectCompany: (id: string) => void;
  onCopyEmail: () => void;
}

interface CommandAction {
  id: string;
  group: 'Navigation' | 'Projects' | 'Experience' | 'Actions';
  label: string;
  hint?: string;
  icon: typeof ArrowRight;
  perform: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onOpenResume,
  onSelectProject,
  onSelectCompany,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const reducedMotion = useReducedMotion();

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const actions = useMemo<CommandAction[]>(() => {
    const navActions: CommandAction[] = [
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Jump to Selected Projects',
        hint: '#projects',
        icon: FolderGit2,
        perform: () => jumpTo('projects'),
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        label: 'Jump to Work Experience',
        hint: '#experience',
        icon: Briefcase,
        perform: () => jumpTo('experience'),
      },
      {
        id: 'nav-stack',
        group: 'Navigation',
        label: 'Jump to Stack Matrix',
        hint: '#stack',
        icon: Code2,
        perform: () => jumpTo('stack'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Jump to Direct Contact',
        hint: '#contact',
        icon: Mail,
        perform: () => jumpTo('contact'),
      },
    ];

    const projectActions: CommandAction[] = PROJECTS.map((project, idx) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      label: `Inspect ${project.title}`,
      hint: `0${idx + 1} · ${project.badge}`,
      icon: FolderGit2,
      perform: () => {
        onSelectProject(project.id);
        jumpTo('projects');
      },
    }));

    const companyActions: CommandAction[] = EXPERIENCES.map((exp) => ({
      id: `exp-${exp.id}`,
      group: 'Experience',
      label: `View ${exp.company}`,
      hint: exp.period,
      icon: Briefcase,
      perform: () => {
        onSelectCompany(exp.id);
        jumpTo('experience');
      },
    }));

    const quickActions: CommandAction[] = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Printable Resume Sheet',
        hint: 'Print / PDF',
        icon: FileText,
        perform: () => onOpenResume(),
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: Copy,
        perform: () => onCopyEmail(),
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label:
          theme === 'light'
            ? 'Switch to Anodized Graphite (Dark)'
            : 'Switch to Matte Alabaster (Light)',
        hint: 'Theme',
        icon: theme === 'light' ? Moon : Sun,
        perform: () => onToggleTheme(),
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        hint: 'External',
        icon: Github,
        perform: () => window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: Linkedin,
        perform: () => window.open(PROFILE.socials.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-leetcode',
        group: 'Actions',
        label: 'Open LeetCode Profile (600+)',
        hint: 'External',
        icon: Code2,
        perform: () => window.open(PROFILE.socials.leetcode, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...quickActions, ...projectActions, ...companyActions, ...navActions];
  }, [theme, onCopyEmail, onOpenResume, onSelectCompany, onSelectProject, onToggleTheme, reducedMotion]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q)),
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].perform();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="no-print fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="chassis-card relative z-10 w-full max-w-xl overflow-hidden rounded-2xl"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or company..."
                aria-label="Search commands"
                className="w-full bg-transparent text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-[var(--ink-muted)]">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((action, idx) => {
                  const Icon = action.icon;
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => {
                        action.perform();
                        onClose();
                      }}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[var(--accent-ink)]' : 'text-[var(--ink-muted)]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate text-[13.5px] font-medium">
                          {action.label}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                          active ? 'text-[var(--accent-ink)]/85' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {action.hint ?? action.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-2 font-mono text-[10px] text-[var(--ink-muted)]">
              <span>↑↓ NAVIGATE · ↵ SELECT</span>
              <span>ESC CLOSE</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
