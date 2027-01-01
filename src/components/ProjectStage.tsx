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
  User,
  Wallet,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { useClipboard } from '../hooks/useClipboard';
import { SectionHeader } from './SectionHeader';

interface ProjectStageProps {
  activeProjectId: string;
  onSelectProject: (id: string) => void;
}

type ExplifyTab = 'transactions' | 'profile' | 'income';

const EXPLIFY_SIDEBAR = [
  { id: 'transactions', label: 'Transactions', icon: Wallet },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'income', label: 'Add Income', icon: Repeat },
] as const;

function ExplifyPreview() {
  const [tab, setTab] = useState<ExplifyTab>('transactions');
  const [incomeMode, setIncomeMode] = useState<'add' | 'transfer'>('add');

  return (
    <div className="flex h-full flex-col gap-3">
      {/* Real Explify structure: dark "Hi, User" header bar */}
      <div className="flex shrink-0 items-center justify-between gap-2 rounded-xl bg-[#181A1E] px-3.5 py-2 text-[#F2F2EE]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
          <span className="font-display text-[13px] font-bold truncate">
            Hi, Saurabh
          </span>
        </div>
        <span className="font-mono text-[10px] text-white/60 shrink-0">
          /app/{tab === 'income' ? 'add_income' : tab}
        </span>
      </div>

      {/* Main Explify 2-part app shell: Left Sidebar Tabs + Active View */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-[136px_minmax(0,1fr)]">
        {/* Left Sidebar matching App.tsx tabs */}
        <div
          role="tablist"
          aria-label="Explify app views"
          className="flex gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1.5 sm:flex-col"
        >
          {EXPLIFY_SIDEBAR.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`flex min-h-[34px] flex-1 sm:flex-none items-center justify-center sm:justify-start gap-1.5 rounded-lg px-2 py-1.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
          <div className="mt-auto hidden border-t border-[var(--line)] px-1 pt-2 font-mono text-[10px] leading-snug text-[var(--ink-muted)] sm:block">
            Add Expense · Recurring
          </div>
        </div>

        {/* Right Active View matching Expenses.tsx / UserProfile.tsx / IncomeTabsSection.tsx */}
        <div className="flex min-w-0 flex-col gap-2.5">
          {tab === 'transactions' && (
            <>
              {/* Month Picker + Total Transaction / Extra Income dark summary bar from Expenses.tsx */}
              <div className="shrink-0 rounded-xl bg-[#181A1E] p-3 text-[#F2F2EE]">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-white/65">
                  <span>January 2025 ▾</span>
                  <span>/transaction/get</span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-2">
                  <div>
                    <p className="font-mono text-[10px] text-white/55">Total Transaction</p>
                    <p className="font-display text-[15px] font-bold text-[#FF7A59] tabular-nums">
                      ₹18,450
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-white/55">Extra Income</p>
                    <p className="font-display text-[15px] font-bold text-[#3AD186] tabular-nums">
                      ₹4,500
                    </p>
                  </div>
                </div>
              </div>

              {/* Date-grouped transaction block matching TransactionsGroupedByDate */}
              <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono text-[10px] font-semibold text-[var(--ink-secondary)]">
                  <span>Mon · 06 Jan</span>
                  <span>DEBIT / CREDIT / TRANSFER</span>
                </div>
                <div className="flex flex-1 flex-col justify-between divide-y divide-[var(--line)]">
                  {[
                    { title: 'Monthly Rent', meta: 'Primary Bank · DEBIT', amt: '-₹15,000', tone: 'text-[var(--accent-text)]' },
                    { title: 'Freelance Bonus', meta: 'Primary Bank · CREDIT', amt: '+₹4,500', tone: 'text-[var(--status-ok)]' },
                    { title: 'Savings Move', meta: 'Primary → Savings · TRANSFER', amt: '₹3,450', tone: 'text-[var(--ink)]' },
                  ].map((row) => (
                    <div key={row.title} className="flex items-center justify-between gap-2 px-3 py-2">
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-[var(--ink)] truncate">{row.title}</p>
                        <p className="font-mono text-[10px] text-[var(--ink-muted)] truncate">{row.meta}</p>
                      </div>
                      <span className={`font-mono text-[11px] font-semibold tabular-nums shrink-0 ${row.tone}`}>
                        {row.amt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'profile' && (
            <>
              {/* Account Information block matching UserProfile.tsx (max 5 accounts) */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-[13px] font-bold text-[var(--ink)]">
                      Account Information
                    </p>
                    <p className="font-mono text-[10px] text-[var(--ink-muted)]">
                      You can have at most 5 accounts.
                    </p>
                  </div>
                  <span className="rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink)]">
                    + Add new
                  </span>
                </div>
                <div className="space-y-1.5">
                  {[
                    { name: 'Primary Bank', status: 'Active' },
                    { name: 'Savings Account', status: 'Active' },
                  ].map((acc, i) => (
                    <div
                      key={acc.name}
                      className="flex items-center justify-between rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-2 text-[12px]"
                    >
                      <span className="font-semibold text-[var(--ink)]">
                        {i + 1}. {acc.name}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-[var(--status-ok)]">
                        {acc.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recurring Expenses block matching RecurringExpensesList */}
              <div className="flex flex-1 flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3">
                <div className="flex items-center justify-between font-mono text-[10px] font-semibold text-[var(--ink-secondary)]">
                  <span>RECURRING EXPENSES</span>
                  <span className="text-[var(--accent-text)]">Auto-tracked</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="flex items-center justify-between rounded-lg bg-[var(--surface-subtle)] px-2.5 py-2 text-[12px]">
                    <span className="font-medium text-[var(--ink)]">Rent · Broadband · SIP</span>
                    <span className="font-mono text-[10px] text-[var(--ink-muted)]">Monthly</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {tab === 'income' && (
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 gap-3">
              {/* Add / Transfer segmented bar matching IncomeTabsSection.tsx */}
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#181A1E] p-1">
                {(['add', 'transfer'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setIncomeMode(m)}
                    className={`min-h-[32px] rounded-lg font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                      incomeMode === m
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {m === 'add' ? 'Add Money' : 'Transfer'}
                  </button>
                ))}
              </div>

              <div className="flex-1 space-y-2.5">
                <p className="font-display text-[13px] font-bold text-[var(--ink)]">
                  {incomeMode === 'add'
                    ? 'Add Money to Account'
                    : 'Transfer Between Accounts'}
                </p>
                <div className="space-y-2 text-[12px] text-[var(--ink-secondary)]">
                  <div className="rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-2">
                    {incomeMode === 'add' ? 'Account: Primary Bank' : 'From: Primary → To: Savings'}
                  </div>
                  <div className="rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-2">
                    {incomeMode === 'add'
                      ? 'Updates account balance and logs a CREDIT transaction.'
                      : 'Debits source, credits target, and logs a TRANSFER entry.'}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--line)] pt-2 font-mono text-[10px] text-[var(--ink-muted)]">
                <span>JWT Protected Endpoint</span>
                <span className="text-[var(--status-ok)] font-semibold">TypeORM SQL</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const BRIDGEKIT_TARGETS = {
  antigravity: {
    label: 'Antigravity',
    format: '~/.gemini/config/mcp_config.json',
    snippet: `{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"]
    }
  }
}`,
    note: 'Auto-wraps legacy SSE URLs via npx -y mcp-remote',
  },
  cursor: {
    label: 'Cursor',
    format: '.cursor/mcp.json',
    snippet: `{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"]
    }
  }
}`,
    note: 'Generates cursor:// 1-click install deeplink',
  },
  claude: {
    label: 'Claude Code',
    format: 'Terminal command',
    snippet: `claude mcp add github -- npx -y @modelcontextprotocol/server-github`,
    note: 'Maps hooks.json & Claude tool matchers cleanly',
  },
  codex: {
    label: 'Codex',
    format: '~/.codex/config.toml',
    snippet: `[mcp_servers.github]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-github"]`,
    note: 'Formats valid TOML + AGENTS.md guardrails',
  },
} as const;

type BridgeKitTargetKey = keyof typeof BRIDGEKIT_TARGETS;

function BridgeKitPreview() {
  const [target, setTarget] = useState<BridgeKitTargetKey>('antigravity');
  const { copied, copy } = useClipboard();
  const current = BRIDGEKIT_TARGETS[target];

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* Real Bridgekit Navbar Strip matching src/components/Navbar.tsx */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[var(--ink)] font-mono text-[10px] font-bold text-[var(--surface)]">
            BK
          </span>
          <span className="font-display text-[13px] font-bold text-[var(--ink)]">
            Bridgekit
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--ink-muted)]">
          <span>Plugins</span>
          <span>·</span>
          <span>Skills</span>
          <span>·</span>
          <span>MCP</span>
          <span>·</span>
          <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-semibold text-[var(--accent-text)]">
            Converter
          </span>
        </div>
      </div>

      {/* Real 4-Agent Install Tabs matching src/pages/ConverterPage.tsx */}
      <div className="shrink-0 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--ink)]">
            <FileCode2 className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
            <span>4-Agent Config Converter</span>
          </span>
          <span className="font-mono text-[10px] text-[var(--ink-muted)]">
            #/convert
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Bridgekit target coding agent"
          className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 sm:grid-cols-4"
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
                className={`min-h-[34px] truncate rounded-lg px-2 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fixed-height Converted Output guarantees 0px layout shift across 1-line and 8-line formats */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-1.5">
          <span className="font-mono text-[10px] font-semibold text-[var(--ink-secondary)] truncate">
            {current.format}
          </span>
          <button
            type="button"
            onClick={() => copy(current.snippet)}
            className="inline-flex min-h-[26px] shrink-0 items-center gap-1 rounded border border-[var(--line)] bg-[var(--surface)] px-2 font-mono text-[10px] font-semibold text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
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
        <pre className="flex-1 overflow-auto p-3 font-mono text-[11px] leading-[1.55] text-[var(--ink)]">
          <code>{current.snippet}</code>
        </pre>
      </div>

      {/* Real Compatibility Note Strip */}
      <div className="flex shrink-0 items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[var(--status-ok)] font-semibold truncate">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{current.note}</span>
        </span>
        <span className="hidden sm:inline shrink-0 text-[var(--ink-muted)]">
          100+ tools
        </span>
      </div>
    </div>
  );
}

const PCV_PAGES = {
  home: {
    route: '/index.html',
    heading: 'Expert Chartered Accountancy Services You Can Trust',
    copy: 'Personalized tax, auditing, and financial solutions to help your business thrive.',
    highlights: ['Founded in 2018 · Pune', 'Audit, Taxation & Advisory', 'Office Gallery & Client Reviews'],
  },
  about: {
    route: '/about-us.html',
    heading: 'Tax, Audit, Compliance & Financial Advisory',
    copy: 'Full-service CA firm in Pune partnering with corporate and co-operative clients.',
    highlights: ['Understanding Client Needs', 'Strategic Planning & Execution', 'Continuous Compliance Support'],
  },
  services: {
    route: '/services.html',
    heading: 'Our Practice Areas & Services',
    copy: 'Assurance, taxation, corporate law, and advisory services delivered under one roof.',
    highlights: ['Audit & Assurance · Bank Audit', 'Taxation · Consultancy', 'Corporate Laws · Company Setup'],
  },
  careers: {
    route: '/careers.html',
    heading: 'Join Us! — We are Hiring',
    copy: 'Build a career in finance and accounting. Articleship roles at careers@pcvandcompany.com.',
    highlights: ['Statutory & Internal Audits', 'GST & Corporate Taxation', 'Bank Audits & Mentorship'],
  },
} as const;

type PcvPageKey = keyof typeof PCV_PAGES;

function PcvPreview() {
  const [page, setPage] = useState<PcvPageKey>('home');
  const current = PCV_PAGES[page];

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* Real PCV Navbar matching index.html (Home, About, Services, Careers) — single row */}
      <div className="flex shrink-0 items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[var(--ink)] font-mono text-[10px] font-bold text-[var(--surface)]">
            PCV
          </span>
          <span className="hidden font-display text-[13px] font-bold text-[var(--ink)] sm:inline">
            PCV &amp; Co.
          </span>
        </div>

        <div
          role="tablist"
          aria-label="PCV website pages"
          className="flex items-center gap-1"
        >
          {(
            [
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'services', label: 'Services' },
              { id: 'careers', label: 'Careers' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={page === tab.id}
              onClick={() => setPage(tab.id)}
              className={`min-h-[30px] rounded-md px-2 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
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

      {/* Real PCV Page Content Wireframe matching pcvandcompany.com */}
      <div className="flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[var(--ink-muted)]">
            <span>{current.route}</span>
            <span>PUNE · EST. 2018</span>
          </div>
          <h4 className="font-display text-[15px] font-bold leading-snug text-[var(--ink)]">
            {current.heading}
          </h4>
          <p className="text-[12px] leading-relaxed text-[var(--ink-secondary)]">
            {current.copy}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-1.5 pt-2">
          {current.highlights.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--ink)]"
            >
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]"
                aria-hidden="true"
              />
              <span className="truncate">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Real Visible Site Footer Details from pcvandcompany.com */}
      <div className="flex shrink-0 items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-mono text-[10px] text-[var(--ink-secondary)]">
        <span className="inline-flex items-center gap-1.5 truncate">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--status-ok)]" aria-hidden="true" />
          <span className="truncate">Sinhagad Rd, Pune · India</span>
        </span>
        <span className="hidden sm:inline shrink-0 text-[var(--ink-muted)]">
          info@pcvandcompany.com
        </span>
      </div>
    </div>
  );
}

function ProjectPreviewWindow({ project }: { project: ProjectItem }) {
  const urlBar =
    project.id === 'explify'
      ? 'daily-xpense-tracker.netlify.app'
      : project.id === 'bridgekit'
        ? 'bridgekit // #/convert'
        : 'pcvandcompany.com';

  return (
    <div className="chassis-recess flex h-full flex-col overflow-hidden rounded-xl">
      {/* Crisp Browser / Device Chrome */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1 text-center font-mono text-[10px] text-[var(--ink-secondary)]">
          {urlBar}
        </div>
        <span className="hidden sm:inline-flex shrink-0 items-center rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          Interactive
        </span>
      </div>

      {/* Fixed-height Interactive Preview Stage guarantees 0px layout shift across all inner tabs */}
      <div className="h-[420px] sm:h-[404px] overflow-hidden p-3.5 sm:p-4">
        {project.id === 'explify' && <ExplifyPreview />}
        {project.id === 'bridgekit' && <BridgeKitPreview />}
        {project.id === 'pcvandcompany' && <PcvPreview />}
      </div>

      {/* Transparent Labeling Footer */}
      <div className="mt-auto flex shrink-0 items-center justify-between border-t border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[10px] text-[var(--ink-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <Layers className="h-3 w-3 text-[var(--accent-text)]" aria-hidden="true" />
          <span>Interactive preview · Click tabs above</span>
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
          className="chassis-card rounded-2xl p-4 sm:p-6 lg:min-h-[578px] lg:p-7"
        >
          <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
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
