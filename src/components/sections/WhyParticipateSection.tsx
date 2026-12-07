import { useState } from 'react';
import { BusFront, Gavel, ListChecks, Presentation, Store, Trophy, type LucideIcon } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';

/* DESIGN.md §5.7: each benefit is an icon and a title; hovering, focusing or tapping it expands it in place. */
const ICONS: Record<string, LucideIcon> = {
  masterclasses: Presentation,
  'investor-exposure': Gavel,
  'prototype-stalls': Store,
  'cash-prizes': Trophy,
  'travel-hostel': BusFront,
  'structured-shortlist': ListChecks,
};

export function WhyParticipateSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="panel" aria-labelledby="why-heading">
      <div className="panel-inner">
        <SectionHead id="why-heading" title="Built for serious student founders" />
        <ul
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2 items-start list-none p-0 my-0 -mx-3"
          onMouseLeave={() => setActive(null)}
        >
          {EVENT_CONFIG.whyParticipate.map((item) => {
            const Icon = ICONS[item.id] ?? ListChecks;
            const open = active === item.id;
            return (
              <li
                key={item.id}
                onMouseEnter={() => setActive(item.id)}
                className={`rounded-[var(--radius-sm)] transition-colors duration-200 motion-reduce:transition-none ${open ? 'bg-[var(--stone)]' : ''}`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`why-detail-${item.id}`}
                  onFocus={(event) => {
                    /* Keyboard focus opens; a tap's focus is handled by onClick so it doesn't open then close. */
                    if (event.currentTarget.matches(':focus-visible')) setActive(item.id);
                  }}
                  onClick={() => setActive(open ? null : item.id)}
                  className="w-full text-left flex items-center gap-4 p-3 rounded-[var(--radius-sm)]"
                >
                  <span
                    className={`shrink-0 w-10 h-10 rounded-[var(--radius-sm)] flex items-center justify-center transition-colors duration-200 ${
                      open ? 'bg-[var(--ink)] text-[var(--on-dark)]' : 'bg-[var(--stone)] text-[var(--ink)]'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-[17px] font-semibold leading-snug tracking-[-0.01em]">{item.title}</span>
                </button>
                <div
                  id={`why-detail-${item.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-3 pb-4 pl-[68px]">
                      <p className="text-[15px] leading-relaxed text-[var(--muted)]">{item.description}</p>
                      <p className="mt-2 text-[length:var(--text-caption)] font-medium text-[var(--ink)]">{item.status}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
