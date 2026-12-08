import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, animate, motion, useMotionValue, type AnimationPlaybackControls } from 'framer-motion';
import { Flag } from 'lucide-react';
import { STARTUP_JOURNEY } from '@/data/competition';
import { SectionHead } from '@/components/ui/SectionHead';
import { useMediaQuery, useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * DESIGN.md §5.7: six stages on one timeline. Nothing on the timeline changes
 * size on hover. On desktop the details show only while a stage is hovered
 * (or focused): the detail panel eases open under the timeline, slides its
 * content in the direction of travel as the pointer moves between stages, and
 * eases shut when the pointer leaves the timeline and panel. On phones the
 * stages are an accordion, all closed at first.
 *
 * Red rush (owner, 2026-12-08): on desktop, moving from one stage to another sends a crimson streak
 * along that stretch of the line; it fades back to the ink line once it arrives, so red only shows
 * during the move. The new stage's dot fills with crimson from the bottom as the streak lands.
 * Reduced motion: no streak, the dot changes at once.
 */

const EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];
const SPRING = { type: 'spring', stiffness: 480, damping: 40, mass: 0.8 } as const;
const HOVER_INTENT_MS = 90;
const LEAVE_GRACE_MS = 140;
/** The streak's travel: quick start, hard brake, longer for longer jumps. */
const RUSH_EASE: [number, number, number, number] = [0.7, 0, 0.15, 1];
const rushSeconds = (steps: number) => Math.min(0.14 + 0.05 * steps, 0.32);

/** Height of an element (callback ref), kept current with ResizeObserver. */
function useMeasuredHeight<T extends HTMLElement>() {
  const [height, setHeight] = useState<number | 'auto'>('auto');
  const observer = useRef<ResizeObserver | null>(null);
  const ref = useCallback((el: T | null) => {
    observer.current?.disconnect();
    if (!el) return;
    setHeight(el.offsetHeight);
    observer.current = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.current.observe(el);
  }, []);
  useEffect(() => () => observer.current?.disconnect(), []);
  return [ref, height] as const;
}

function StageDot({
  step,
  selected,
  fillDelay = 0,
  reducedMotion = false,
}: {
  step: number;
  selected: boolean;
  /** Seconds to wait before the crimson fill covers the dot (the streak's travel time). */
  fillDelay?: number;
  reducedMotion?: boolean;
}) {
  return (
    <span className="relative z-10 shrink-0 w-[27px] h-[27px]">
      {selected && (
        <motion.span
          layoutId="journey-ring"
          aria-hidden="true"
          className="absolute -inset-[5px] rounded-full border-2 border-[var(--ink)] bg-[var(--paper)]"
          transition={SPRING}
        />
      )}
      <span className="absolute inset-0 overflow-hidden rounded-full bg-[var(--ink)] transition-transform duration-200 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none group-hover:scale-110">
        {/* Crimson covers the dot from the bottom up once the streak reaches it. */}
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--accent)]"
          initial={false}
          animate={{ clipPath: selected ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)' }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : selected
                ? { duration: 0.16, ease: [0.3, 0.9, 0.3, 1], delay: fillDelay }
                : { duration: 0.2, ease: EASE }
          }
        />
        <span className="relative flex h-full w-full items-center justify-center text-[13px] font-semibold tabular text-[var(--on-dark)]">
          {step}
        </span>
      </span>
    </span>
  );
}

function DesktopJourney() {
  const reducedMotion = useReducedMotionPreference();
  const [selected, setSelected] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  // How far the streak travels on the current move (stages), for timing the line and the dot fill.
  const [jump, setJump] = useState(1);
  // The current move, so its streak can play once; `id` restarts it on every move.
  const [move, setMove] = useState<{ from: number; to: number; id: number } | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number | undefined>(undefined);
  const [contentRef, contentHeight] = useMeasuredHeight<HTMLDivElement>();

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Mirror of `selected` that is current inside event handlers.
  const selectedRef = useRef<number | null>(null);
  const moveId = useRef(0);
  // The streak is driven imperatively so every move restarts it cleanly.
  const streakScale = useMotionValue(0);
  const streakOpacity = useMotionValue(0);
  const streakRuns = useRef<AnimationPlaybackControls[]>([]);
  useEffect(() => () => streakRuns.current.forEach((c) => c.stop()), []);

  const select = (idx: number) => {
    window.clearTimeout(hoverTimer.current);
    const current = selectedRef.current;
    if (current === idx) return;
    selectedRef.current = idx;
    setDirection(current === null || idx > current ? 1 : -1);
    setJump(current === null ? 0 : Math.abs(idx - current));
    if (current !== null) {
      moveId.current += 1;
      setMove({ from: current, to: idx, id: moveId.current });
      if (!reducedMotion) {
        const rush = rushSeconds(Math.abs(idx - current));
        streakRuns.current.forEach((c) => c.stop());
        streakScale.set(0);
        streakOpacity.set(1);
        streakRuns.current = [
          animate(streakScale, 1, { duration: rush, ease: RUSH_EASE }),
          animate(streakOpacity, 0, { duration: 0.45, ease: 'easeOut', delay: rush }),
        ];
      }
    }
    setSelected(idx);
  };

  const close = () => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      selectedRef.current = null;
      setSelected(null);
    }, LEAVE_GRACE_MS);
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      selectedRef.current = null;
      setSelected(null);
    }
  };

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const last = STARTUP_JOURNEY.length - 1;
    const target =
      event.key === 'ArrowRight' ? (idx === last ? 0 : idx + 1)
      : event.key === 'ArrowLeft' ? (idx === 0 ? last : idx - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (target === null) return;
    event.preventDefault();
    select(target);
    tabRefs.current[target]?.focus();
  };

  const stage = selected === null ? null : STARTUP_JOURNEY[selected];

  return (
    // Timeline and panel share one hover area, so the pointer can move down onto the panel.
    <div onMouseLeave={close} onBlur={onBlur}>
      <div role="tablist" aria-label="Journey stages" className="relative grid grid-cols-6 gap-x-6">
        <span aria-hidden="true" className="absolute left-0 right-0 top-[13px] h-px bg-[var(--rule-strong)]" />
        {/* The red rush: covers only the stretch being travelled, runs to the new stage, then fades. */}
        {move && !reducedMotion && (
          <motion.span
            aria-hidden="true"
            className="absolute top-[12px] h-[3px] rounded-full bg-[var(--accent)]"
            style={{
              left: `calc(13px + ${Math.min(move.from, move.to)} * ((100% - 120px) / 6 + 24px))`,
              width: `calc(${Math.abs(move.to - move.from)} * ((100% - 120px) / 6 + 24px))`,
              transformOrigin: move.to > move.from ? 'left center' : 'right center',
              scaleX: streakScale,
              opacity: streakOpacity,
            }}
          />
        )}
        {STARTUP_JOURNEY.map((item, idx) => {
          const isSelected = selected === idx;
          return (
            <button
              key={item.step}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`stage-tab-${item.step}`}
              aria-selected={isSelected}
              aria-controls="stage-panel"
              tabIndex={isSelected || (selected === null && idx === 0) ? 0 : -1}
              onMouseEnter={() => {
                window.clearTimeout(hoverTimer.current);
                if (selected === null) {
                  hoverTimer.current = window.setTimeout(() => select(idx), HOVER_INTENT_MS);
                } else {
                  // Already open: switch at once.
                  select(idx);
                }
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(':focus-visible')) select(idx);
              }}
              onClick={() => select(idx)}
              onKeyDown={(event) => onKey(event, idx)}
              className="group relative min-w-0 text-left flex flex-col gap-5 pb-7 rounded-[var(--radius-sm)] cursor-pointer"
            >
              <StageDot
                step={item.step}
                selected={isSelected}
                reducedMotion={reducedMotion}
                fillDelay={jump === 0 ? 0 : rushSeconds(jump) * 0.6}
              />
              <span className="block pr-2">
                <span
                  className={`block text-[17px] font-semibold leading-snug tracking-[-0.01em] [text-wrap:balance] transition-colors duration-200 motion-reduce:transition-none ${
                    isSelected ? 'text-[var(--ink)]' : 'text-[var(--muted)] group-hover:text-[var(--ink)]'
                  }`}
                >
                  {item.title}
                </span>
                <span className="block mt-1.5 text-[length:var(--text-caption)] text-[var(--muted)] tabular">
                  {item.dateStatus}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {stage && (
          <motion.div
            key="stage-panel"
            role="tabpanel"
            id="stage-panel"
            aria-labelledby={`stage-tab-${stage.step}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: contentHeight === 'auto' ? 'auto' : contentHeight + 10, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="overflow-hidden"
            onMouseEnter={() => window.clearTimeout(hoverTimer.current)}
          >
            {/* The notch ties the panel to the hovered stage. */}
            <div aria-hidden="true" className="grid grid-cols-6 gap-x-6 h-0">
              <motion.span
                layout
                transition={SPRING}
                style={{ gridColumnStart: (selected ?? 0) + 1 }}
                className="relative top-[3px] ml-[6px] w-[15px] h-[15px] rotate-45 rounded-[2px] bg-[var(--stone)]"
              />
            </div>
            <div ref={contentRef} className="relative mt-[10px] rounded-[var(--radius-md)] bg-[var(--stone)] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                  key={stage.step}
                  custom={direction}
                  variants={{
                    enter: (dir: number) => ({ opacity: 0, x: dir * 10 }),
                    center: { opacity: 1, x: 0 },
                    exit: (dir: number) => ({ opacity: 0, x: dir * -10 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.14, ease: EASE }}
                  className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 p-8 xl:p-10"
                >
                  <div>
                    <h3 className="h3 [text-wrap:balance]">{stage.title}</h3>
                    <p className="mt-3 text-[15px] text-[var(--ink)] tabular">{stage.dateStatus}</p>
                  </div>
                  <div>
                    <p className="text-[17px] leading-[1.55] text-[var(--muted)] max-w-[60ch]">{stage.summary}</p>
                    <p className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--ink)]">
                      <Flag className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      {stage.deliverable}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileJourney() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ol className="relative list-none p-0 m-0 flex flex-col">
      <span aria-hidden="true" className="absolute left-[13px] top-[13px] bottom-[13px] w-px bg-[var(--rule-strong)]" />
      {STARTUP_JOURNEY.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <li key={item.step} className="relative">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`stage-detail-${item.step}`}
              onClick={() => setOpen(isOpen ? null : idx)}
              className="group w-full text-left flex gap-4 min-h-[44px] pb-5 rounded-[var(--radius-sm)]"
            >
              <StageDot step={item.step} selected={isOpen} />
              <span className="block pt-[3px]">
                <span className="block text-[17px] font-semibold leading-snug tracking-[-0.01em]">{item.title}</span>
                <span className="block mt-1 text-[length:var(--text-caption)] text-[var(--muted)] tabular">{item.dateStatus}</span>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`stage-detail-${item.step}`}
                  key="detail"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="ml-[43px] mb-5 rounded-[var(--radius-md)] bg-[var(--stone)] p-5">
                    <p className="text-[15px] leading-relaxed text-[var(--muted)]">{item.summary}</p>
                    <p className="mt-3 flex items-start gap-2 text-[length:var(--text-caption)] font-semibold text-[var(--ink)]">
                      <Flag className="w-3.5 h-3.5 mt-[2px] shrink-0" strokeWidth={2} aria-hidden="true" />
                      {item.deliverable}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}

export function StartupJourneySection() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <section className="panel" aria-labelledby="journey-heading">
      <div className="panel-inner">
        <SectionHead
          id="journey-heading"
          title="The six-stage startup journey"
          actions={
            <Link to="/competition" className="text-link inline-flex items-center min-h-[44px]">
              Competition and tracks
            </Link>
          }
        />
        {isDesktop ? <DesktopJourney /> : <MobileJourney />}
      </div>
    </section>
  );
}
