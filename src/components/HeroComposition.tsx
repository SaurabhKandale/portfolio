import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Check, Gauge, ShieldCheck } from 'lucide-react';

type EditorTab = 'backend' | 'frontend';
type TokenKind = 'kw' | 'fn' | 'type' | 'str' | 'num' | 'plain' | 'punct';

interface CodeToken {
  text: string;
  kind?: TokenKind;
}

interface CodeLine {
  num: string;
  tokens: CodeToken[];
}

const TOKEN_CLASSES: Record<TokenKind, string> = {
  kw: 'text-[#FF7A59]',
  fn: 'text-[#93C5FD]',
  type: 'text-[#FCD34D]',
  str: 'text-[#6EE7B7]',
  num: 'text-[#FDBA74]',
  plain: 'text-[#F2F2EE]',
  punct: 'text-white/50',
};

const CODE_SNIPPETS: Record<EditorTab, { file: string; lines: CodeLine[] }> = {
  backend: {
    file: 'api/orders.ts',
    lines: [
      {
        num: '01',
        tokens: [
          { text: 'import ', kind: 'kw' },
          { text: '{ verifyJWT } ', kind: 'plain' },
          { text: 'from ', kind: 'kw' },
          { text: "'./auth'", kind: 'str' },
          { text: ';', kind: 'punct' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: 'import ', kind: 'kw' },
          { text: '{ sessionCache, db } ', kind: 'plain' },
          { text: 'from ', kind: 'kw' },
          { text: "'./services'", kind: 'str' },
          { text: ';', kind: 'punct' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: 'export async function ', kind: 'kw' },
          { text: 'GET', kind: 'fn' },
          { text: '(req: ', kind: 'punct' },
          { text: 'Request', kind: 'type' },
          { text: ') {', kind: 'punct' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '  const ', kind: 'kw' },
          { text: 'user ', kind: 'plain' },
          { text: '= await ', kind: 'kw' },
          { text: 'verifyJWT', kind: 'fn' },
          { text: '(req.headers);', kind: 'plain' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '  if ', kind: 'kw' },
          { text: '(!user) ', kind: 'plain' },
          { text: 'return new ', kind: 'kw' },
          { text: 'Response', kind: 'fn' },
          { text: '(null, { status: ', kind: 'plain' },
          { text: '401', kind: 'num' },
          { text: ' });', kind: 'punct' },
        ],
      },
      {
        num: '06',
        tokens: [
          { text: '  const ', kind: 'kw' },
          { text: 'key ', kind: 'plain' },
          { text: '= ', kind: 'punct' },
          { text: '`orders:${user.id}:recent`', kind: 'str' },
          { text: ';', kind: 'punct' },
        ],
      },
      {
        num: '07',
        tokens: [
          { text: '  const ', kind: 'kw' },
          { text: 'headers ', kind: 'plain' },
          { text: '= { ', kind: 'punct' },
          { text: "'Cache-Control'", kind: 'str' },
          { text: ': ', kind: 'punct' },
          { text: "'private'", kind: 'str' },
          { text: ' };', kind: 'punct' },
        ],
      },
      {
        num: '08',
        tokens: [
          { text: '  const ', kind: 'kw' },
          { text: 'hit ', kind: 'plain' },
          { text: '= await ', kind: 'kw' },
          { text: 'sessionCache.get', kind: 'fn' },
          { text: '(key);', kind: 'plain' },
        ],
      },
      {
        num: '09',
        tokens: [
          { text: '  if ', kind: 'kw' },
          { text: '(hit) ', kind: 'plain' },
          { text: 'return ', kind: 'kw' },
          { text: 'Response.json', kind: 'fn' },
          { text: '({ orders: hit }, { headers });', kind: 'plain' },
        ],
      },
      {
        num: '10',
        tokens: [
          { text: '  const ', kind: 'kw' },
          { text: 'rows ', kind: 'plain' },
          { text: '= await ', kind: 'kw' },
          { text: 'db.orders.findByUser', kind: 'fn' },
          { text: '(user.id);', kind: 'plain' },
        ],
      },
      {
        num: '11',
        tokens: [
          { text: '  await ', kind: 'kw' },
          { text: 'sessionCache.set', kind: 'fn' },
          { text: '(key, rows, { ttl: ', kind: 'plain' },
          { text: '60', kind: 'num' },
          { text: ' });', kind: 'punct' },
        ],
      },
      {
        num: '12',
        tokens: [
          { text: '  return ', kind: 'kw' },
          { text: 'Response.json', kind: 'fn' },
          { text: '({ orders: rows }, { headers });', kind: 'plain' },
        ],
      },
      {
        num: '13',
        tokens: [{ text: '}', kind: 'punct' }],
      },
    ],
  },
  frontend: {
    file: 'Storefront.tsx',
    lines: [
      {
        num: '01',
        tokens: [
          { text: 'import ', kind: 'kw' },
          { text: '{ Suspense } ', kind: 'plain' },
          { text: 'from ', kind: 'kw' },
          { text: "'react'", kind: 'str' },
          { text: ';', kind: 'punct' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: 'import ', kind: 'kw' },
          { text: '{ fetchHero, Media, ProductGrid } ', kind: 'plain' },
          { text: 'from ', kind: 'kw' },
          { text: "'@/ui'", kind: 'str' },
          { text: ';', kind: 'punct' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: 'export async function ', kind: 'kw' },
          { text: 'StorefrontPage', kind: 'fn' },
          { text: '() {', kind: 'punct' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '  const ', kind: 'kw' },
          { text: 'hero ', kind: 'plain' },
          { text: '= await ', kind: 'kw' },
          { text: 'fetchHero', kind: 'fn' },
          { text: '({ revalidate: ', kind: 'plain' },
          { text: '60', kind: 'num' },
          { text: ' });', kind: 'punct' },
        ],
      },
      {
        num: '05',
        tokens: [{ text: '  return (', kind: 'kw' }],
      },
      {
        num: '06',
        tokens: [
          { text: '    <main ', kind: 'kw' },
          { text: 'className=', kind: 'plain' },
          { text: '"mx-auto max-w-6xl px-6"', kind: 'str' },
          { text: '>', kind: 'kw' },
        ],
      },
      {
        num: '07',
        tokens: [
          { text: '      <Media ', kind: 'type' },
          { text: 'src={hero.img} sizes=', kind: 'plain' },
          { text: '"100vw" ', kind: 'str' },
          { text: 'priority />', kind: 'type' },
        ],
      },
      {
        num: '08',
        tokens: [
          { text: '      <Suspense ', kind: 'type' },
          { text: 'fallback={<ProductGrid.Skeleton />}>', kind: 'plain' },
        ],
      },
      {
        num: '09',
        tokens: [
          { text: '        <ProductGrid ', kind: 'type' },
          { text: 'region={hero.region} />', kind: 'plain' },
        ],
      },
      {
        num: '10',
        tokens: [{ text: '      </Suspense>', kind: 'type' }],
      },
      {
        num: '11',
        tokens: [{ text: '    </main>', kind: 'kw' }],
      },
      {
        num: '12',
        tokens: [{ text: '  );', kind: 'punct' }],
      },
      {
        num: '13',
        tokens: [{ text: '}', kind: 'punct' }],
      },
    ],
  },
};

const VITALS = [
  { label: 'LCP', score: 99, display: '0.8s' },
  { label: 'INP', score: 98, display: '32ms' },
  { label: 'CLS', score: 100, display: '0.00' },
];

function RingGauge({
  label,
  score,
  display,
  delay,
}: {
  label: string;
  score: number;
  display: string;
  delay: number;
}) {
  const reducedMotion = useReducedMotion();
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative flex h-12 w-12 items-center justify-center">
        <svg viewBox="0 0 44 44" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="var(--line)"
            strokeWidth="3"
          />
          <motion.circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="var(--status-ok)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={reducedMotion ? { strokeDashoffset: offset } : { strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="absolute font-mono text-[10px] font-bold text-[var(--ink)] tabular-nums">
          {display}
        </span>
      </div>
      <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {label}
      </span>
    </div>
  );
}

export function HeroComposition() {
  const reducedMotion = useReducedMotion();
  const [tab, setTab] = useState<EditorTab>('backend');
  const [sessionIsolated, setSessionIsolated] = useState(true);
  const [activeLine, setActiveLine] = useState(3);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 22 });

  const backX = useTransform(smoothX, [-0.5, 0.5], [6, -6]);
  const backY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const frontAX = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const frontAY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);

  const frontBX = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const frontBY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const snippet = CODE_SNIPPETS[tab];

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative flex h-full w-full flex-col"
    >
      {/* Subtle warm backdrop wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-3xl opacity-75"
        style={{
          background:
            'radial-gradient(circle at 60% 42%, var(--accent-soft), transparent 68%)',
        }}
      />

      <div className="relative flex h-full flex-col justify-between gap-3.5">
        {/* PLATE 1: Full-Stack Code Window (Balanced 11-line syntax-highlighted snippets) */}
        <motion.div
          style={reducedMotion ? undefined : { x: backX, y: backY }}
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#2A2D34] bg-[#131519] text-[#F2F2EE] shadow-[0_28px_60px_-20px_rgba(17,18,20,0.38)]"
        >
          {/* Window Chrome with Backend / Frontend Tabs */}
          <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#1A1D23] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-white/6 p-0.5 font-mono text-[10.5px]">
              <button
                type="button"
                onClick={() => {
                  setTab('backend');
                  setActiveLine(3);
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
                  tab === 'backend'
                    ? 'bg-white/14 font-semibold text-white'
                    : 'text-white/55 hover:text-white/85'
                }`}
              >
                api/orders.ts
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('frontend');
                  setActiveLine(7);
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
                  tab === 'frontend'
                    ? 'bg-white/14 font-semibold text-white'
                    : 'text-white/55 hover:text-white/85'
                }`}
              >
                Storefront.tsx
              </button>
            </div>

            <span className="hidden rounded bg-white/8 px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/60 sm:inline">
              TS
            </span>
          </div>

          {/* Fixed-height code viewport guarantees 0px layout shift when toggling tabs */}
          <div className="flex h-[324px] flex-1 flex-col justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={snippet.file}
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="flex h-full flex-col justify-between px-4 py-3.5 sm:px-5 font-mono text-[11px] sm:text-[12px] leading-[1.55]"
              >
                {snippet.lines.map((line, i) => {
                  const isFocused = i === activeLine;
                  return (
                    <div
                      key={line.num}
                      onMouseEnter={() => setActiveLine(i)}
                      className={`flex items-center gap-3.5 rounded-md px-2 py-[1px] transition-colors duration-150 ${
                        isFocused ? 'bg-white/8' : 'bg-transparent'
                      }`}
                    >
                      <span className="w-5 shrink-0 select-none text-[10px] text-white/30 tabular-nums">
                        {line.num}
                      </span>
                      <span className="truncate whitespace-pre">
                        {line.tokens.map((tok, tIdx) => (
                          <span key={tIdx} className={TOKEN_CLASSES[tok.kind ?? 'plain']}>
                            {tok.text}
                          </span>
                        ))}
                      </span>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Status Bar */}
          <div className="flex items-center justify-between border-t border-white/10 bg-[#181B20] px-4 py-2 font-mono text-[10px] text-white/55">
            <span className="inline-flex items-center gap-1.5 text-[#34D399]">
              <Check className="h-3 w-3" aria-hidden="true" />
              <span>
                {tab === 'backend'
                  ? sessionIsolated
                    ? 'JWT + Session Cache'
                    : 'Public API Cache'
                  : 'SSR Ready'}
              </span>
            </span>
            <span>Node · React · TS</span>
          </div>
        </motion.div>

        {/* BOTTOM PLATES: Backend Auth/Cache + Frontend Web Vitals */}
        <div className="relative z-20 grid shrink-0 grid-cols-1 gap-3.5 sm:grid-cols-12">
          {/* PLATE 2: Backend API & Auth Card */}
          <motion.div
            style={reducedMotion ? undefined : { x: frontAX, y: frontAY }}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="chassis-card flex flex-col justify-between rounded-2xl p-4 shadow-[0_18px_40px_-14px_rgba(17,18,20,0.18)] sm:col-span-6"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                <span>API & AUTH</span>
              </span>
              <span className="font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                Node · SQL
              </span>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-2">
              <div>
                <div className="text-[12px] font-semibold text-[var(--ink)]">
                  Session Cache
                </div>
                <div className="font-mono text-[10px] text-[var(--ink-muted)]">
                  {sessionIsolated ? 'JWT · User-scoped' : 'Shared edge'}
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={sessionIsolated}
                aria-label="Toggle session-scoped cache preview"
                onClick={() => setSessionIsolated((prev) => !prev)}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors ${
                  sessionIsolated ? 'bg-[var(--accent)]' : 'bg-[var(--line-strong)]'
                }`}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className={`h-5 w-5 rounded-full bg-white shadow-sm ${
                    sessionIsolated ? 'ml-auto' : 'mr-auto'
                  }`}
                />
              </button>
            </div>
          </motion.div>

          {/* PLATE 3: Frontend Web Vitals Card */}
          <motion.div
            style={reducedMotion ? undefined : { x: frontBX, y: frontBY }}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="chassis-card flex flex-col justify-between rounded-2xl p-4 shadow-[0_18px_40px_-14px_rgba(17,18,20,0.18)] sm:col-span-6"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                <Gauge className="h-3.5 w-3.5 text-[var(--status-ok)]" aria-hidden="true" />
                <span>WEB VITALS</span>
              </span>
              <span className="font-mono text-[10px] font-semibold text-[var(--status-ok)]">
                99 / 100
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              {VITALS.map((vital, idx) => (
                <RingGauge
                  key={vital.label}
                  label={vital.label}
                  score={vital.score}
                  display={vital.display}
                  delay={0.25 + idx * 0.12}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
