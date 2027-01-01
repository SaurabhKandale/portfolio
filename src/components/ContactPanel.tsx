import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useClipboard } from '../hooks/useClipboard';
import { SectionHeader } from './SectionHeader';

type SubmitState = 'idle' | 'submitting' | 'success' | 'preview' | 'error';

const TOPICS = [
  'Full-Stack Engineering Role',
  'Frontend / Backend Project',
  'Freelance Collaboration',
  'General Hello',
] as const;

export function ContactPanel() {
  const { copied, copy } = useClipboard();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim().slice(0, 100);
    const cleanEmail = email.trim().slice(0, 254);
    const cleanMessage = message.trim().slice(0, 2000);
    const safeTopic = TOPICS.includes(topic as (typeof TOPICS)[number]) ? topic : TOPICS[0];
    if (!cleanName || !cleanEmail || !cleanMessage) return;

    setStatus('submitting');

    const payload = new URLSearchParams({
      'form-name': 'portfolio-contact',
      'bot-field': botField,
      name: cleanName,
      email: cleanEmail,
      topic: safeTopic,
      message: cleanMessage,
    });

    const isLocalHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1');

    if (isLocalHost) {
      await new Promise((r) => setTimeout(r, 320));
      setStatus('preview');
      setName('');
      setEmail('');
      setMessage('');
      return;
    }

    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (res.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 scroll-mt-20">
      <SectionHeader
        index="05"
        eyebrow="Contact"
        title="Get in touch."
        description="Open to full-stack engineering roles and interesting projects."
      />

      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
        {/* Left 5 Cols: Direct Channels, Personal Avatar & Availability */}
        <div className="chassis-card flex flex-col justify-between rounded-2xl p-5 sm:p-7 lg:col-span-5">
          <div className="space-y-5">
            {/* Personal Avatar Header */}
            <div className="flex items-center gap-3.5 border-b border-[var(--line)] pb-4">
              <div className="relative shrink-0">
                <img
                  src="/saurabh-avatar.jpg"
                  alt="Saurabh Kandale"
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-16 w-16 rounded-2xl border border-[var(--line-strong)] object-cover object-center"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--surface)] bg-[var(--status-ok)]"
                />
              </div>
              <div className="min-w-0">
                <div className="font-display text-base font-bold text-[var(--ink)]">
                  {PROFILE.name}
                </div>
                <div className="font-mono text-[11px] font-medium text-[var(--accent-text)]">
                  Technology Engineer @ Maxxton
                </div>
                <div className="mt-0.5 text-[12px] text-[var(--ink-muted)] truncate">
                  {PROFILE.availability}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] leading-snug text-[var(--ink)]">
                Say hello.
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                Email me directly, connect on GitHub or LinkedIn, or send a note here.
              </p>
            </div>

            {/* Direct Email Box */}
            <div className="chassis-recess rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>DIRECT EMAIL</span>
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center font-mono text-[13px] sm:text-[14px] font-semibold text-[var(--ink)] hover:text-[var(--accent-text)] break-all"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={() => copy(PROFILE.email)}
                className="hardware-key inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-[13px] font-semibold text-[var(--ink)] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--status-ok)]" aria-hidden="true" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-[var(--line)] pt-5">
            <div className="flex items-center gap-2 text-[13px] text-[var(--ink-secondary)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>
            <div className="flex items-center gap-2 text-[13px] text-[var(--ink-secondary)]">
              <Clock className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              <span>Usually replies within 24 hours</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hardware-key inline-flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-[13px] font-semibold text-[var(--ink)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hardware-key inline-flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-[13px] font-semibold text-[var(--ink)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Tactile Message Form */}
        <div className="chassis-card rounded-2xl p-5 sm:p-7 lg:col-span-7">
          <form
            name="portfolio-contact"
            method="POST"
            data-netlify="true"
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input type="hidden" name="form-name" value="portfolio-contact" />
            <p className="hidden" aria-hidden="true">
              <label>
                Leave this field empty:
                <input
                  name="bot-field"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  className="min-h-[46px] w-full rounded-xl border border-[var(--line-strong)] bg-[var(--surface-subtle)] px-3.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="min-h-[46px] w-full rounded-xl border border-[var(--line-strong)] bg-[var(--surface-subtle)] px-3.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)]"
                />
              </div>
            </div>

            {/* Custom Styled Select with appearance-none + background-image: none + Lucide Chevron */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-topic"
                className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]"
              >
                Topic
              </label>
              <div className="relative">
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  style={{ backgroundImage: 'none' }}
                  className="braun-select min-h-[46px] w-full rounded-xl border border-[var(--line-strong)] bg-[var(--surface-subtle)] pl-3.5 pr-10 text-[14px] font-medium text-[var(--ink)] transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)] cursor-pointer"
                >
                  {TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, project scope, or what you'd like to discuss..."
                className="w-full resize-none rounded-xl border border-[var(--line-strong)] bg-[var(--surface-subtle)] p-3.5 text-[14px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)]"
              />
            </div>

            {/* Feedback Banner */}
            {status === 'success' && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-[var(--status-ok)]/30 bg-[var(--status-ok-soft)] p-3.5 text-[13px] text-[var(--ink)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-ok)]"
                  aria-hidden="true"
                />
                <span>
                  Message delivered. Thank you for reaching out — Saurabh usually replies within 24 hours.
                </span>
              </div>
            )}

            {status === 'preview' && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3.5 text-[13px] text-[var(--ink)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
                <span>
                  Local preview mode: message validated cleanly. When deployed live, submissions are delivered directly to Saurabh&apos;s inbox.
                </span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] p-3.5 text-[13px] text-[var(--ink)]"
              >
                Unable to send right now. Please email{' '}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-semibold underline text-[var(--accent-text)]"
                >
                  {PROFILE.email}
                </a>{' '}
                directly.
              </div>
            )}

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                Usually replies within 24 hours
              </p>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
