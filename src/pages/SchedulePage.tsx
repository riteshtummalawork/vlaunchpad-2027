import { CalendarClock, MapPin } from 'lucide-react';
import { SCHEDULE_CONFIG } from '@/data/schedule';
import { EVENT_CONFIG } from '@/data/event';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { CountdownBand } from '@/components/sections/CountdownBand';

export default function SchedulePage() {
  usePageMeta({
    title: 'Schedule & Important Dates',
    description:
      'Milestone dates, submission windows, and Summit Day agenda structure for V-LaunchPad 2027 — 6th Edition.',
    path: '/schedule',
  });

  return (
    <>
      <PageHeader
        eyebrow="Timeline & Milestones"
        title="Schedule & Important"
        italicWord="Dates"
        subtitle={SCHEDULE_CONFIG.announcementNote}
        breadcrumbLabel="Schedule"
      />

      <CountdownBand />

      <section className="surface-ivory py-20 md:py-24 border-b border-[var(--border-light)]">
        <div className="container-editorial space-y-10">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              Road to Amaravati
            </p>
            <h2 className="font-display font-extrabold text-3xl text-[var(--text-dark)] mt-2">
              2027 Competition Milestones
            </h2>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-[var(--border-light-strong)] space-y-8">
            {SCHEDULE_CONFIG.milestones.map((ms) => (
              <article
                key={ms.id}
                className="relative rounded-2xl border border-[var(--border-light)] bg-white p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full bg-[var(--brand-accent)] border-4 border-[var(--bg-ivory)]"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-accent)]">
                    {ms.phase}
                  </span>
                  <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-[var(--bg-ivory-warm)] text-[var(--text-dark)]">
                    {ms.dateLabel}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-dark)] mt-2">
                  {ms.title}
                </h3>
                <p className="text-[var(--text-dark-muted)] mt-2 text-sm sm:text-base">
                  {ms.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-obsidian py-20 md:py-24">
        <div className="container-editorial space-y-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                Summit Day Format
              </p>
              <h2 className="font-display font-extrabold text-3xl text-white mt-2">
                Grand Finale Day Structure
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[var(--text-light-muted)]">
              <MapPin className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
              <span>{EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.city}</span>
            </div>
          </div>

          <div className="divide-y divide-[var(--border-dark)] border-t border-b border-[var(--border-dark)]">
            {SCHEDULE_CONFIG.summitDayAgenda.map((item) => (
              <div key={item.id} className="py-6 grid gap-4 md:grid-cols-12 md:items-center">
                <div className="md:col-span-3 flex items-center gap-2 font-mono-tech text-xs text-[var(--brand-gold)]">
                  <CalendarClock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.time}</span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-display font-bold text-lg text-white">{item.title}</h3>
                  <p className="text-xs text-[var(--text-light-muted)] mt-1">{item.note}</p>
                </div>
                <div className="md:col-span-2 font-mono-tech text-xs text-[var(--brand-accent)]">
                  {item.track}
                </div>
                <div className="md:col-span-2 text-xs text-[var(--text-light-muted)] md:text-right">
                  {item.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
