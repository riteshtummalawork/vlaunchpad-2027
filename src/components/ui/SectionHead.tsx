import { type ReactNode } from 'react';

interface SectionHeadProps {
  /** Short muted label in the left column (desktop). */
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Optional actions (buttons/links) under the intro. */
  actions?: ReactNode;
  id?: string;
}

/** DESIGN.md §4: [ label 3 cols | heading + intro 9 cols ], left-aligned, ruled below. */
export function SectionHead({ label, title, intro, actions, id }: SectionHeadProps) {
  return (
    <div className="grid lg:grid-cols-12 gap-y-3 pb-8 md:pb-10">
      <p className="lg:col-span-3 text-sm font-semibold text-[var(--muted)] pt-2">{label}</p>
      <div className="lg:col-span-9 flex flex-col gap-5">
        <h2 id={id} className="font-display text-[var(--ink)]" style={{ fontSize: 'var(--text-h2)' }}>
          {title}
        </h2>
        {intro && <div className="max-w-[60ch] text-[var(--ink)]">{intro}</div>}
        {actions && <div className="flex flex-col sm:flex-row gap-3">{actions}</div>}
      </div>
    </div>
  );
}
