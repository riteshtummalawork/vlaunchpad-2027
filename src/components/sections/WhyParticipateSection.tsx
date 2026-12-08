import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BusFront, Gavel, ListChecks, Plus, Presentation, Store, Trophy, type LucideIcon } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';
import { useMediaQuery, useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * DESIGN.md §5.7: six benefit cards in independent columns (3 / 2 / 1), so an opening card
 * only pushes the card under it, never a whole row. While the section is on screen the cards
 * open one after another (every 2s) with a thin line filling to the next change. Hovering a
 * card opens it after a short delay and holds the cycle; leaving the cards closes it and the
 * cycle carries on. Reduced motion turns the cycle off. Click, tap or Enter also opens a card.
 */
const ICONS: Record<string, LucideIcon> = {
  masterclasses: Presentation,
  'investor-exposure': Gavel,
  'prototype-stalls': Store,
  'cash-prizes': Trophy,
  'travel-hostel': BusFront,
  'structured-shortlist': ListChecks,
};

const EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];
const ADVANCE_MS = 2000;
const HOVER_OPEN_MS = 120;

export function WhyParticipateSection() {
  const items = EVENT_CONFIG.whyParticipate;
  const reducedMotion = useReducedMotionPreference();
  const isLg = useMediaQuery('(min-width: 1024px)');
  const isSm = useMediaQuery('(min-width: 640px)');
  const columnCount = isLg ? 3 : isSm ? 2 : 1;

  const [open, setOpen] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false); // pointer or keyboard focus inside the cards
  const [cycle, setCycle] = useState(0); // restarts the timer line after a manual open
  const sectionRef = useRef<HTMLElement>(null);
  const lastIdx = useRef(-1); // the card the cycle continues from
  const hoverTimer = useRef<number | undefined>(undefined);

  const running = !reducedMotion && inView && !held;

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);
  useEffect(() => {
    if (open !== null) lastIdx.current = items.findIndex((item) => item.id === open);
  }, [open, items]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setOpen(items[(lastIdx.current + 1) % items.length].id);
    }, ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [running, open, cycle, items]);

  // Reading order stays row by row: column j holds items j, j + n, j + 2n…
  const columns = Array.from({ length: columnCount }, (_, col) =>
    items.map((item, index) => ({ item, index })).filter(({ index }) => index % columnCount === col),
  );

  return (
    <section ref={sectionRef} className="panel" aria-labelledby="why-heading">
      <div className="panel-inner">
        <SectionHead id="why-heading" title="What V-LaunchPad gives you" />
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => {
            window.clearTimeout(hoverTimer.current);
            setOpen(null);
            setHeld(false);
          }}
          onFocus={(event) => {
            if ((event.target as HTMLElement).matches(':focus-visible')) setHeld(true);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false);
          }}
        >
          {columns.map((column, col) => (
            <ul key={col} className="flex flex-col gap-3 list-none p-0 m-0">
              {column.map(({ item, index }) => {
                const Icon = ICONS[item.id] ?? ListChecks;
                const isOpen = open === item.id;
                return (
                  <li
                    key={item.id}
                    className={`group/why relative overflow-hidden rounded-[var(--radius-md)] border transition-colors duration-300 motion-reduce:transition-none ${
                      isOpen
                        ? 'border-[var(--ink)] bg-[var(--white)]'
                        : 'border-[var(--rule)] bg-[var(--paper)] hover:border-[var(--rule-strong)]'
                    }`}
                    onMouseEnter={() => {
                      window.clearTimeout(hoverTimer.current);
                      hoverTimer.current = window.setTimeout(() => setOpen(item.id), HOVER_OPEN_MS);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`why-detail-${item.id}`}
                      onClick={() => {
                        setOpen(isOpen ? null : item.id);
                        setCycle((n) => n + 1);
                      }}
                      className="w-full text-left p-5 flex flex-col gap-4 rounded-[var(--radius-md)]"
                    >
                      <span className="flex items-center justify-between">
                        <span
                          aria-hidden="true"
                          className={`w-10 h-10 rounded-[var(--radius-sm)] flex items-center justify-center transition-colors duration-200 motion-reduce:transition-none ${
                            isOpen ? 'bg-[var(--accent)] text-[var(--white)]' : 'bg-[var(--stone)] text-[var(--ink)]'
                          }`}
                        >
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </span>
                        <span className="flex items-center gap-3 text-[var(--muted)]">
                          <span aria-hidden="true" className="tabular text-[length:var(--text-caption)]">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <motion.span
                            aria-hidden="true"
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.25, ease: EASE }}
                            className={isOpen ? 'text-[var(--ink)]' : ''}
                          >
                            <Plus className="w-4 h-4" strokeWidth={2} />
                          </motion.span>
                        </span>
                      </span>
                      <span className="text-[17px] font-semibold leading-snug tracking-[-0.01em] [text-wrap:balance]">
                        {item.title}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`why-detail-${item.id}`}
                          key="detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.4, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 -mt-1">
                            <p className="text-[15px] leading-relaxed text-[var(--muted)]">{item.description}</p>
                            <p className="mt-3 text-[length:var(--text-caption)] font-medium text-[var(--ink)]">{item.status}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {isOpen && running && (
                      <motion.span
                        key={`${item.id}-${cycle}`}
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent)] origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: ADVANCE_MS / 1000, ease: 'linear' }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
