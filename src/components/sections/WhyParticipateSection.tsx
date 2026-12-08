import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BusFront, Gavel, ListChecks, Plus, Presentation, Store, Trophy, type LucideIcon } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * DESIGN.md §5.7: each benefit is an icon and a title. While the section is on
 * screen the items open one after another by themselves (every 2s), with a
 * thin line under the open item filling up to the next change. Hovering an
 * item opens it after a slight delay and holds the cycle; moving the pointer
 * off the list closes it, and the cycle carries on from there. Reduced motion
 * turns the cycle off. A click, tap or Enter also opens an item.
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
const SPRING = { type: 'spring', stiffness: 480, damping: 42, mass: 0.8 } as const;
const ADVANCE_MS = 2000;
const HOVER_OPEN_MS = 120;

export function WhyParticipateSection() {
  const items = EVENT_CONFIG.whyParticipate;
  const reducedMotion = useReducedMotionPreference();
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false); // pointer or keyboard focus inside the list
  const [cycle, setCycle] = useState(0); // restarts the timer line after a manual open
  const sectionRef = useRef<HTMLElement>(null);
  const lastIdx = useRef(-1); // the item the cycle continues from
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

  // Advance to the next item on a timer (after a closed spell too, so it never snaps open).
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setOpen(items[(lastIdx.current + 1) % items.length].id);
    }, ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [running, open, cycle, items]);

  return (
    <section ref={sectionRef} className="panel" aria-labelledby="why-heading">
      <div className="panel-inner">
        <SectionHead id="why-heading" title="What V-LaunchPad gives you" />
        <ul
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2 items-start list-none p-0 my-0 -mx-3"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => {
            window.clearTimeout(hoverTimer.current);
            setHovered(null);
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
          {items.map((item) => {
            const Icon = ICONS[item.id] ?? ListChecks;
            const isOpen = open === item.id;
            const lit = hovered === item.id || isOpen;
            return (
              <li
                key={item.id}
                className="relative rounded-[var(--radius-md)]"
                onMouseEnter={() => {
                  setHovered(item.id);
                  window.clearTimeout(hoverTimer.current);
                  hoverTimer.current = window.setTimeout(() => setOpen(item.id), HOVER_OPEN_MS);
                }}
              >
                {(hovered === item.id || (hovered === null && isOpen)) && (
                  <motion.span
                    layoutId="why-highlight"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[var(--radius-md)] bg-[var(--stone)]"
                    transition={SPRING}
                  />
                )}
                {isOpen && hovered !== null && hovered !== item.id && (
                  // The open item keeps its fill while the highlight visits another item.
                  <span aria-hidden="true" className="absolute inset-0 rounded-[var(--radius-md)] bg-[var(--stone)]" />
                )}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`why-detail-${item.id}`}
                  onClick={() => {
                    setOpen(isOpen ? null : item.id);
                    setCycle((n) => n + 1);
                  }}
                  onFocus={() => setHovered(item.id)}
                  onBlur={() => setHovered(null)}
                  className="relative w-full text-left flex items-center gap-4 p-3 rounded-[var(--radius-md)]"
                >
                  <span
                    aria-hidden="true"
                    className={`shrink-0 w-10 h-10 rounded-[var(--radius-sm)] flex items-center justify-center transition-colors duration-200 motion-reduce:transition-none ${
                      isOpen
                        ? 'bg-[var(--ink)] text-[var(--on-dark)]'
                        : lit
                          ? 'bg-[var(--white)] text-[var(--ink)]'
                          : 'bg-[var(--stone)] text-[var(--ink)]'
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <span className="flex-1 text-[17px] font-semibold leading-snug tracking-[-0.01em] [text-wrap:balance]">{item.title}</span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 45 : 0, opacity: lit ? 1 : 0.45 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="shrink-0 text-[var(--muted)]"
                  >
                    <Plus className="w-4 h-4" strokeWidth={2} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`why-detail-${item.id}`}
                      key="detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="relative overflow-hidden"
                    >
                      <div className="px-3 pb-4 pl-[68px] pr-10">
                        <p className="text-[15px] leading-relaxed text-[var(--muted)]">{item.description}</p>
                        <p className="mt-2 text-[length:var(--text-caption)] font-medium text-[var(--ink)]">{item.status}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                {isOpen && running && (
                  // Time left until the next item opens.
                  <motion.span
                    key={`${item.id}-${cycle}`}
                    aria-hidden="true"
                    className="absolute left-3 right-3 bottom-0 h-[2px] rounded-full bg-[var(--ink)]/70 origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: ADVANCE_MS / 1000, ease: 'linear' }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
