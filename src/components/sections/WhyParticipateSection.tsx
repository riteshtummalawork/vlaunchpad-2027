import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue } from 'framer-motion';
import { ArrowRight, BusFront, Gavel, ListChecks, Presentation, Store, Trophy, type LucideIcon } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';
import { useMediaQuery, useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * DESIGN.md §5.7: a numbered index of the six benefits on the left and one large feature
 * panel on the right that shows the open benefit. While the section is on screen the index
 * opens each benefit in turn (every 2.6s). A crimson progress line under the open row fills
 * from left to right: across the 2.6s while cycling, or quickly (450ms) when a row is hovered
 * or focused, which opens it at once and holds the cycle. Leaving the section restarts the
 * line on that row and the cycle carries on. Below 1024px the panel folds into the list: the open row
 * expands in place. Reduced motion turns the cycle and transitions off.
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
const ADVANCE_MS = 2600;

export function WhyParticipateSection() {
  const items = EVENT_CONFIG.whyParticipate;
  const reducedMotion = useReducedMotionPreference();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const [openIdx, setOpenIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the timer line after a manual pick
  const sectionRef = useRef<HTMLElement>(null);

  const running = !reducedMotion && inView && !held;
  // One progress value for the open row's line (0 → 1), driven imperatively so a hover can
  // finish a fill already under way instead of restarting it.
  const progress = useMotionValue(reducedMotion ? 1 : 0);
  const rowKey = `${openIdx}-${cycle}`;
  const lastRowKey = useRef(rowKey);
  const active = items[openIdx];
  const ActiveIcon = ICONS[active.id] ?? ListChecks;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setOpenIdx((i) => (i + 1) % items.length), ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [running, openIdx, cycle, items.length]);

  // Layout effect: reset before paint, so a newly opened row never flashes a full line.
  useLayoutEffect(() => {
    if (reducedMotion) {
      progress.set(1);
      return;
    }
    if (lastRowKey.current !== rowKey) {
      lastRowKey.current = rowKey;
      progress.set(0);
    }
    if (held) {
      const controls = animate(progress, 1, { duration: 0.45, ease: EASE });
      return () => controls.stop();
    }
    if (running) {
      const controls = animate(progress, 1, { duration: (ADVANCE_MS / 1000) * (1 - progress.get()), ease: 'linear' });
      return () => controls.stop();
    }
    progress.set(0);
  }, [rowKey, held, running, reducedMotion, progress]);

  const release = () => {
    setHeld(false);
    setCycle((n) => n + 1); // the line and the timer restart together on the open row
  };

  const pick = (idx: number) => {
    setOpenIdx(idx);
    setCycle((n) => n + 1);
  };

  const duration = reducedMotion ? 0 : 0.35;

  return (
    <section ref={sectionRef} className="panel" aria-labelledby="why-heading">
      <div className="panel-inner">
        <SectionHead id="why-heading" title="What V-LaunchPad gives you" />
        <div
          className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-12 items-start"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={release}
          onFocus={(event) => {
            if ((event.target as HTMLElement).matches(':focus-visible')) setHeld(true);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) release();
          }}
        >
          <ol className="list-none p-0 m-0 border-t border-[var(--rule)]">
            {items.map((item, idx) => {
              const isOpen = idx === openIdx;
              const Icon = ICONS[item.id] ?? ListChecks;
              return (
                <li key={item.id} className="relative border-b border-[var(--rule)]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={isDesktop ? 'why-feature' : `why-detail-${item.id}`}
                    onMouseEnter={() => isDesktop && idx !== openIdx && pick(idx)}
                    onFocus={() => idx !== openIdx && pick(idx)}
                    onClick={() => pick(idx)}
                    className="group w-full text-left flex items-center gap-4 py-4 pr-2"
                  >
                    <span
                      aria-hidden="true"
                      className={`tabular w-7 shrink-0 text-[length:var(--text-caption)] transition-colors duration-200 motion-reduce:transition-none ${
                        isOpen ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {!isDesktop && (
                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 shrink-0 rounded-[var(--radius-sm)] flex items-center justify-center transition-colors duration-200 motion-reduce:transition-none ${
                          isOpen ? 'bg-[var(--accent)] text-[var(--white)]' : 'bg-[var(--stone)] text-[var(--ink)]'
                        }`}
                      >
                        <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                      </span>
                    )}
                    <span
                      className={`flex-1 text-[17px] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-200 motion-reduce:transition-none ${
                        isOpen ? 'text-[var(--ink)]' : 'text-[var(--muted)] group-hover:text-[var(--ink)]'
                      }`}
                    >
                      {item.title}
                    </span>
                    {isDesktop && (
                      <ArrowRight
                        aria-hidden="true"
                        className={`w-4 h-4 shrink-0 transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
                          isOpen ? 'opacity-100 translate-x-0 text-[var(--accent)]' : 'opacity-0 -translate-x-2'
                        }`}
                        strokeWidth={2}
                      />
                    )}
                  </button>
                  {!isDesktop && (
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`why-detail-${item.id}`}
                          key="detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pl-[96px] pr-2">
                            <p className="text-[15px] leading-relaxed text-[var(--muted)]">{item.description}</p>
                            <p className="mt-2 text-[length:var(--text-caption)] font-medium text-[var(--ink)]">{item.status}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                  {isOpen && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-px h-[2px] bg-[var(--accent)] origin-left"
                      style={{ scaleX: progress }}
                    />
                  )}
                </li>
              );
            })}
          </ol>

          {isDesktop && (
            <div
              id="why-feature"
              aria-live="polite"
              className="relative min-h-[360px] overflow-hidden rounded-[var(--radius-md)] bg-[var(--charcoal)] text-[var(--on-dark)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="absolute inset-0 flex flex-col p-10"
                >
                  <div className="flex items-start justify-between">
                    <span
                      aria-hidden="true"
                      className="w-14 h-14 rounded-[var(--radius-md)] flex items-center justify-center bg-[var(--accent)] text-[var(--white)]"
                    >
                      <ActiveIcon className="w-7 h-7" strokeWidth={1.6} />
                    </span>
                    <span aria-hidden="true" className="tabular text-[56px] font-semibold leading-none tracking-[-0.03em] text-[var(--white)]/15">
                      {String(openIdx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[var(--white)] [text-wrap:balance]">
                      {active.title}
                    </h3>
                    <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-[var(--on-dark)]/80">{active.description}</p>
                    <p className="mt-6 inline-flex items-center gap-2 text-[length:var(--text-caption)] font-medium text-[var(--white)]">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                      {active.status}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
