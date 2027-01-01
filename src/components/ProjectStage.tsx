import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  Github,
  Globe,
  Layers,
  Repeat,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { useClipboard } from '../hooks/useClipboard';
import { SectionHeader } from './SectionHeader';

interface ProjectStageProps {
  activeProjectId: string;
  onSelectProject: (id: string) => void;
}

const EXPLIFY_DATA = {
  monthly: {
    label: 'Monthly Ledger',
    total: '₹34,850',
    delta: '12 entries',
    bars: [
      { category: 'Housing & Utilities', pct: 48, amount: '₹16,800' },
      { category: 'Groceries & Dining', pct: 29, amount: '₹10,150' },
      { category: 'Transit & Subscriptions', pct: 23, amount: '₹7,900' },
    ],
    rows: [
      { title: 'Apartment Rent', account: 'HDFC Bank', amount: '-₹15,000', tag: 'Housing' },
      { title: 'Salary Credit', account: 'HDFC Bank', amount: '+₹92,000', tag: 'Income' },
      { title: 'Account Transfer', account: 'Savings Vault', amount: '₹12,000', tag: 'Transfer' },
    ],
  },
  recurring: {
    label: 'Recurring Rules',
    total: '₹19,499 / mo',
    delta: '4 active rules',
    bars: [
      { category: 'Fixed Rent Cycle', pct: 77, amount: '₹15,000' },
      { category: 'Broadband & Fiber', pct: 13, amount: '₹2,499' },
      { category: 'Cloud & Media', pct: 10, amount: '₹2,000' },
    ],
    rows: [
      { title: 'Monthly Rent Auto-Log', account: '1st of month', amount: '₹15,000', tag: 'Active' },
      { title: 'Fiber Internet', account: '5th of month', amount: '₹1,199', tag: 'Active' },
      { title: 'SIP Transfer', account: '10th of month', amount: '₹3,300', tag: 'Transfer' },
    ],
  },
} as const;

function ExplifyPreview() {
  const [mode, setMode] = useState<'monthly' | 'recurring'>('monthly');
  const current = EXPLIFY_DATA[mode];

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      {/* Top interactive mode bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
            <Wallet className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[11px] font-semibold text-[var(--ink)]">
              Explify Ledger
            </p>
            <p className="font-mono text-[10px] text-[var(--ink-muted)]">
              JWT Auth · TypeORM
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Explify preview view"
          className="inline-flex rounded-lg border border-[var(--line)] bg-[var(--surface)] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'monthly'}
            onClick={() => setMode('monthly')}
            className={`min-h-[34px] rounded-md px-2.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
              mode === 'monthly'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'recurring'}
            onClick={() => setMode('recurring')}
            className={`inline-flex min-h-[34px] items-center gap-1 rounded-md px-2.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
              mode === 'recurring'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            <Repeat className="h-3 w-3" aria-hidden="true" />
            <span>Recurring</span>
          </button>
        </div>
      </div>

      {/* Summary readout */}
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              {current.label}
            </span>
            <p className="mt-0.5 font-display text-2xl font-bold tracking-tight text-[var(--ink)] tabular-nums">
              {current.total}
            </p>
          </div>
          <span className="rounded-md bg-[var(--surface-subtle)] border border-[var(--line)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink-secondary)]">
            {current.delta}
          </span>
        </div>

        {/* Category allocation bars */}
        <div className="mt-3.5 space-y-2.5">
          {current.bars.map((bar) => (
            <div key={bar.category} className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[var(--ink-secondary)] truncate pr-2">
                  {bar.category}
                </span>
                <span className="font-mono font-semibold text-[var(--ink)] tabular-nums shrink-0">
                  {bar.amount}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                <motion.div
                  key={`${mode}-${bar.category}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${bar.pct}%` }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-[var(--accent)]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent entries list */}
      <div className="space-y-1.5">
        {current.rows.map((row) => (
          <div
            key={`${mode}-${row.title}`}
            className="flex items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-[12px]"
          >
            <div className="min-w-0">
              <p className="font-semibold text-[var(--ink)] truncate">{row.title}</p>
              <p className="font-mono text-[10px] text-[var(--ink-muted)] truncate">
                {row.account} · {row.tag}
              </p>
            </div>
            <span className="font-mono text-[12px] font-semibold text-[var(--ink)] tabular-nums shrink-0">
              {row.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const BRIDGEKIT_TARGETS = {
  claude: {
    label: 'Claude Code',
    format: '.mcp.json',
    caps: [
      { name: 'MCP Tools', ok: true },
      { name: 'Skills', ok: true },
      { name: 'Hooks', ok: true },
    ],
    snippet: `{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"]
    }
  },
  "skillsDir": ".claude/skills"
}`,
  },
  cursor: {
    label: 'Cursor',
    format: '.cursor/mcp.json',
    caps: [
      { name: 'MCP Tools', ok: true },
      { name: 'Rules (.mdc)', ok: true },
      { name: 'Hooks', ok: false },
    ],
    snippet: `{
  "mcpServers": {
    "github": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"]
    }
  },
  "rulesPath": ".cursor/rules/*.mdc"
}`,
  },
  copilot: {
    label: 'VS Code / Copilot',
    format: '.vscode/mcp.json',
    caps: [
      { name: 'MCP Tools', ok: true },
      { name: 'Instructions', ok: true },
      { name: 'Prompt Files', ok: true },
    ],
    snippet: `{
  "servers": {
    "github": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"]
    }
  },
  "instructions": ".github/copilot-instructions.md"
}`,
  },
} as const;

type BridgeKitTargetKey = keyof typeof BRIDGEKIT_TARGETS;

function BridgeKitPreview() {
  const [target, setTarget] = useState<BridgeKitTargetKey>('claude');
  const { copied, copy } = useClipboard();
  const current = BRIDGEKIT_TARGETS[target];

  return (
    <div className="flex h-full flex-col justify-between gap-3.5">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--ink)]">
            <FileCode2 className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
            <span>Target Agent Schema</span>
          </span>
          <span className="font-mono text-[10px] text-[var(--ink-muted)]">
            {current.format}
          </span>
        </div>

        {/* Clickable target agent pills */}
        <div
          role="tablist"
          aria-label="BridgeKit target agent"
          className="flex flex-wrap gap-1.5"
        >
          {(Object.keys(BRIDGEKIT_TARGETS) as BridgeKitTargetKey[]).map((key) => {
            const item = BRIDGEKIT_TARGETS[key];
            const active = key === target;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTarget(key)}
                className={`min-h-[36px] rounded-lg border px-2.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live converted JSON snippet */}
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-3 py-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            CONVERTED OUTPUT · {current.format}
          </span>
          <button
            type="button"
            onClick={() => copy(current.snippet)}
            className="inline-flex min-h-[28px] items-center gap-1 rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-2 font-mono text-[10px] font-semibold text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[var(--status-ok)]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-[1.6] text-[var(--ink)]">
          <code>{current.snippet}</code>
        </pre>
      </div>

      {/* Compatibility Matrix Strip */}
      <div className="grid grid-cols-3 gap-2">
        {current.caps.map((cap) => (
          <div
            key={cap.name}
            className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-2"
          >
            <p className="font-mono text-[10px] text-[var(--ink-muted)] truncate">
              {cap.name}
            </p>
            <p
              className={`mt-0.5 font-mono text-[11px] font-semibold ${
                cap.ok ? 'text-[var(--status-ok)]' : 'text-[var(--ink-muted)]'
              }`}
            >
              {cap.ok ? 'Supported' : 'Mapped'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const PCV_PAGES = {
  home: {
    route: '/',
    heading: 'PCV & Company — Chartered Accountants',
    copy: 'Audit, taxation, GST compliance, and corporate advisory delivered with clarity for Pune enterprises.',
    highlights: ['Statutory & Internal Audit', 'Direct & Indirect Taxation', 'Corporate Advisory'],
  },
  services: {
    route: '/services.html',
    heading: 'Practice Areas & Advisory Matrix',
    copy: 'Structured service catalog covering statutory audits, GST filings, company formation, and regulatory compliance.',
    highlights: ['Tax Filing & GST Audits', 'ROC & FEMA Compliance', 'Financial Reporting'],
  },
  seo: {
    route: '/sitemap.xml',
    heading: 'Technical SEO & Performance Spec',
    copy: 'Static multi-page architecture engineered for rapid first paint, dark-mode support, and clean search indexing.',
    highlights: ['XML Sitemap + robots.txt', 'Structured Meta & Icons', 'Responsive Mobile First'],
  },
} as const;

type PcvPageKey = keyof typeof PCV_PAGES;

function PcvPreview() {
  const [page, setPage] = useState<PcvPageKey>('home');
  const current = PCV_PAGES[page];

  return (
    <div className="flex h-full flex-col justify-between gap-3.5">
      {/* Mini corporate site header wireframe */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[var(--ink)] font-mono text-[10px] font-bold text-[var(--surface)]">
            CA
          </span>
          <span className="font-display text-xs font-bold text-[var(--ink)]">
            PCV &amp; Co.
          </span>
        </div>

        <div
          role="tablist"
          aria-label="PCV website preview routes"
          className="flex items-center gap-1"
        >
          {(
            [
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Services' },
              { id: 'seo', label: 'SEO' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={page === tab.id}
              onClick={() => setPage(tab.id)}
              className={`min-h-[32px] rounded-md px-2.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                page === tab.id
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Editorial wireframe body */}
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[var(--ink-muted)]">
          <span>ROUTE: {current.route}</span>
          <span>PUNE · INDIA</span>
        </div>
        <h4 className="font-display text-base font-bold leading-snug text-[var(--ink)]">
          {current.heading}
        </h4>
        <p className="text-[12px] leading-relaxed text-[var(--ink-secondary)]">
          {current.copy}
        </p>
        <div className="grid grid-cols-1 gap-1.5 pt-1">
          {current.highlights.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 rounded-lg bg-[var(--surface-subtle)] border border-[var(--line)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--ink)]"
            >
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Technical SEO & Sitemap Badges */}
      <div className="flex flex-wrap gap-1.5">
        {['XML Sitemap ✓', 'robots.txt ✓', 'Dark Mode ✓', 'Static Multi-Page'].map(
          (badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] font-semibold text-[var(--ink-secondary)]"
            >
              <ShieldCheck className="h-3 w-3 text-[var(--status-ok)]" aria-hidden="true" />
              {badge}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

function ProjectPreviewWindow({ project }: { project: ProjectItem }) {
  const urlBar =
    project.id === 'explify'
      ? 'daily-xpense-tracker.netlify.app'
      : project.id === 'bridgekit'
        ? 'bridgekit // schema-converter'
        : 'pcvandcompany.com';

  return (
    <div className="chassis-recess flex h-full flex-col overflow-hidden rounded-xl">
      {/* Crisp Browser / Device Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1 text-center font-mono text-[10px] text-[var(--ink-secondary)]">
          {urlBar}
        </div>
        <span className="hidden sm:inline-flex shrink-0 items-center rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          UI Preview
        </span>
      </div>

      {/* Interactive Preview Stage */}
      <div className="flex-1 p-3.5 sm:p-4">
        {project.id === 'explify' && <ExplifyPreview />}
        {project.id === 'bridgekit' && <BridgeKitPreview />}
        {project.id === 'pcvandcompany' && <PcvPreview />}
      </div>

      {/* Transparent Labeling Footer */}
      <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[10px] text-[var(--ink-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <Layers className="h-3 w-3 text-[var(--accent-text)]" aria-hidden="true" />
          <span>Interactive UI preview · Click tabs above</span>
        </span>
        <span className="hidden sm:inline">{project.impactMetric}</span>
      </div>
    </div>
  );
}

const SHORT_TAB_LABELS: Record<string, string> = {
  explify: 'Explify',
  bridgekit: 'BridgeKit',
  pcvandcompany: 'PCV & Co.',
};

export function ProjectStage({
  activeProjectId,
  onSelectProject,
}: ProjectStageProps) {
  const reducedMotion = useReducedMotion();
  const activeProject =
    PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];

  return (
    <section id="projects" className="py-12 sm:py-16 scroll-mt-20">
      <SectionHeader
        index="01"
        eyebrow="Projects"
        title="Things I’ve built."
        description="Personal full-stack apps, open-source tools, and client work."
        rightSlot={
          <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>3 PROJECTS</span>
          </span>
        }
      />

      {/* 3-Tab Instrument Stage Selector */}
      <div
        role="tablist"
        aria-label="Select project case study"
        className="chassis-card mb-5 grid grid-cols-3 gap-1.5 rounded-2xl p-1.5"
      >
        {PROJECTS.map((project, idx) => {
          const isActive = project.id === activeProject.id;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`project-panel-${project.id}`}
              id={`project-tab-${project.id}`}
              onClick={() => onSelectProject(project.id)}
              className={`relative flex min-h-[52px] flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2.5 rounded-xl px-2 sm:px-4 py-2 text-center transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--accent-ink)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-stage-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-[var(--accent)]"
                />
              )}
              <span
                className={`relative z-10 font-mono text-[11px] font-semibold ${
                  isActive ? 'text-[var(--accent-ink)]/85' : 'text-[var(--ink-muted)]'
                }`}
              >
                0{idx + 1}
              </span>
              <span className="relative z-10 font-display text-[13px] sm:text-[15px] font-bold tracking-[-0.01em] truncate max-w-full">
                <span className="sm:hidden">{SHORT_TAB_LABELS[project.id] ?? project.title}</span>
                <span className="hidden sm:inline">{project.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Interactive Case Study Deck */}
      <AnimatePresence mode="wait">
        <motion.article
          key={activeProject.id}
          role="tabpanel"
          id={`project-panel-${activeProject.id}`}
          aria-labelledby={`project-tab-${activeProject.id}`}
          initial={reducedMotion ? false : { opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -14 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="chassis-card rounded-2xl p-4 sm:p-6 lg:p-7"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Interactive Miniature UI Preview Frame */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <ProjectPreviewWindow project={activeProject} />
            </div>

            {/* Right Column: Title, Top-Surfaced Links, Architecture & Highlights */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-7 order-1 lg:order-2">
              <div className="space-y-4">
                {/* Metadata & Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {activeProject.badge}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                    {activeProject.period}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="font-display text-2xl sm:text-[1.85rem] font-bold tracking-[-0.025em] leading-[1.15] text-[var(--ink)]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                    {activeProject.subtitle}
                  </p>
                </div>

                {/* Live Demo & GitHub Links Surfaced RIGHT AT THE TOP for fast mobile reach */}
                <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                  {activeProject.links.map((link) => {
                    const isPrimary = link.kind === 'live';
                    return (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors ${
                          isPrimary
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
                            : 'border border-[var(--line-strong)] bg-[var(--surface-subtle)] text-[var(--ink)] hover:border-[var(--ink)]'
                        }`}
                      >
                        {link.kind === 'live' ? (
                          <Globe className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Github className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>

                {/* Summary */}
                <p className="text-[14.5px] sm:text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
                  {activeProject.summary}
                </p>

                {/* Key Notes — concise, zero repetition */}
                <div className="chassis-recess rounded-xl p-4">
                  <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                    WHAT WENT INTO IT
                  </p>
                  <ul className="space-y-2">
                    {activeProject.architecture.engineeringHighlights.map((item, i) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                          0{i + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Stack Tags */}
              <div className="border-t border-[var(--line)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </section>
  );
}
