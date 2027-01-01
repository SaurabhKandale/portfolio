interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div className="mb-6 sm:mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[var(--line)] pb-5">
      <div className="space-y-2.5 min-w-0">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <span className="inline-flex items-center justify-center rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-semibold text-[var(--accent-text)]">
            {index}
          </span>
          <span aria-hidden="true">/</span>
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-[-0.025em] leading-[1.14] text-[var(--ink)]">
          {title}
        </h2>
        {description && (
          <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
