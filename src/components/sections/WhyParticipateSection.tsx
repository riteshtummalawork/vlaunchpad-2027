import { BusFront, Gavel, ListChecks, Presentation, Store, Trophy, type LucideIcon } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';

/* DESIGN.md §5.7: each benefit is an icon and a title; descriptions live on /competition. */
const ICONS: Record<string, LucideIcon> = {
  masterclasses: Presentation,
  'investor-exposure': Gavel,
  'prototype-stalls': Store,
  'cash-prizes': Trophy,
  'travel-hostel': BusFront,
  'structured-shortlist': ListChecks,
};

export function WhyParticipateSection() {
  return (
    <section className="panel" aria-labelledby="why-heading">
      <div className="panel-inner">
        <SectionHead id="why-heading" title="Built for serious student founders" />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 list-none p-0 m-0">
          {EVENT_CONFIG.whyParticipate.map((item) => {
            const Icon = ICONS[item.id] ?? ListChecks;
            return (
              <li key={item.id} className="flex items-center gap-4">
                <span className="shrink-0 w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--stone)] flex items-center justify-center" aria-hidden="true">
                  <Icon className="w-5 h-5 text-[var(--ink)]" strokeWidth={1.75} />
                </span>
                <span className="text-[17px] font-semibold leading-snug tracking-[-0.01em]">{item.title}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
