import { BusFront, Gavel, ListChecks, Presentation, Store, Trophy, type LucideIcon } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * DESIGN.md §5.7: every benefit is visible at once in a ruled grid (1 / 2 / 3 columns).
 * Each cell has a number, an icon, the title, one line of detail and its status.
 * No auto-cycle and nothing opens or closes, so the layout never jumps. On hover the
 * icon tile turns ink and a crimson rule runs along the top of the cell.
 */
const ICONS: Record<string, LucideIcon> = {
  masterclasses: Presentation,
  'investor-exposure': Gavel,
  'prototype-stalls': Store,
  'cash-prizes': Trophy,
  'travel-hostel': BusFront,
  'structured-shortlist': ListChecks,
};

export function WhyParticipateSection() {
  const items = EVENT_CONFIG.whyParticipate;

  return (
    <section className="panel" aria-labelledby="why-heading">
      <div className="panel-inner">
        <SectionHead id="why-heading" title="What V-LaunchPad gives you" />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px list-none p-0 m-0 border-y border-[var(--rule)] bg-[var(--rule)]">
          {items.map((item, i) => {
            const Icon = ICONS[item.id] ?? ListChecks;
            return (
              <li
                key={item.id}
                className="group/why relative flex flex-col gap-4 bg-[var(--paper)] p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[2px] w-0 bg-[var(--accent)] transition-[width] duration-300 ease-out group-hover/why:w-full motion-reduce:transition-none"
                />
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-[var(--radius-sm)] flex items-center justify-center bg-[var(--stone)] text-[var(--ink)] transition-colors duration-200 group-hover/why:bg-[var(--ink)] group-hover/why:text-[var(--on-dark)] motion-reduce:transition-none"
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <span aria-hidden="true" className="tabular text-[length:var(--text-caption)] text-[var(--muted)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.01em] [text-wrap:balance]">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{item.description}</p>
                </div>
                <p className="mt-auto text-[length:var(--text-caption)] font-medium text-[var(--ink)]">{item.status}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
