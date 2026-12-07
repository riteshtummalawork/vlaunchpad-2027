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

/** DESIGN.md §5.4: big heading left; short body and one action right. */
export function SectionHead({ title, intro, actions, id, dark = false }: SectionHeadProps) {
  return (
    <div className="grid lg:grid-cols-12 gap-x-10 gap-y-5 pb-10 md:pb-14 lg:items-end">
      <h2 id={id} className="h2 lg:col-span-7">
        {title}
      </h2>
      {(intro || actions) && (
        <div className="lg:col-span-5 flex flex-col gap-5 lg:pb-1">
          {intro && (
            <div className={`max-w-[46ch] ${dark ? 'text-[var(--on-dark-muted)]' : 'text-[var(--muted)]'}`}>{intro}</div>
          )}
          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
      )}
    </div>
  );
}
