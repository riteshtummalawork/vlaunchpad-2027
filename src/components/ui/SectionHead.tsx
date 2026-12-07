import { type ReactNode } from 'react';

interface SectionHeadProps {
  title: ReactNode;
  /** Short body, ideally under 40 words (DESIGN.md §0.1). */
  intro?: ReactNode;
  actions?: ReactNode;
  id?: string;
  /** Use on charcoal panels. */
  dark?: boolean;
}

/**
 * DESIGN.md §5.4: poster-scale heading across the full width.
 * With an intro: one row under the heading, intro left and action pushed right.
 * Without an intro: the action sits at the right end of the heading's last line.
 */
export function SectionHead({ title, intro, actions, id, dark = false }: SectionHeadProps) {
  const heading = (
    <h2 id={id} className="poster max-w-[16ch]">
      {title}
    </h2>
  );

  if (!intro) {
    return (
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 md:pb-14">
        {heading}
        {actions && <div className="flex flex-wrap gap-3 shrink-0 md:pb-2">{actions}</div>}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 md:gap-8 pb-10 md:pb-14">
      {heading}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
        <div className={`max-w-[46ch] ${dark ? 'text-[var(--on-dark-muted)]' : 'text-[var(--muted)]'}`}>{intro}</div>
        {actions && <div className="flex flex-wrap gap-3 shrink-0">{actions}</div>}
      </div>
    </div>
  );
}
