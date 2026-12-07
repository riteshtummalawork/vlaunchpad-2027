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
 * DESIGN.md §5.4: title (h2 scale) with its intro under it on the left; actions on the right,
 * aligned to the bottom of that block. On phones: title, intro, then actions.
 */
export function SectionHead({ title, intro, actions, id, dark = false }: SectionHeadProps) {
  return (
    <div className="pb-8 md:pb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 sm:gap-8">
      <div>
        <h2 id={id} className="h2 max-w-[24ch]">
          {title}
        </h2>
        {intro && (
          <div className={`mt-4 max-w-[60ch] ${dark ? 'text-[var(--on-dark-muted)]' : 'text-[var(--muted)]'}`}>{intro}</div>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-3 shrink-0">{actions}</div>}
    </div>
  );
}
