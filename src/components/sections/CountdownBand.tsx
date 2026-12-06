import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarClock, Clock } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { useCountdown } from '@/hooks/useCountdown';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function CountdownBand() {
  const countdown = useCountdown(EVENT_CONFIG.eventDateISO);
  const reducedMotion = useReducedMotionPreference();

  if (!EVENT_CONFIG.visibility.showCountdown) return null;

  const units = [
    {
      label: 'Days',
      value: String(countdown.days).padStart(2, '0'),
      progress: Math.min(100, Math.max(8, ((365 - countdown.days) / 365) * 100)),
      accent: false,
    },
    {
      label: 'Hours',
      value: String(countdown.hours).padStart(2, '0'),
      progress: ((24 - countdown.hours) / 24) * 100,
      accent: false,
    },
    {
      label: 'Minutes',
      value: String(countdown.minutes).padStart(2, '0'),
      progress: ((60 - countdown.minutes) / 60) * 100,
      accent: false,
    },
    {
      label: 'Seconds',
      value: String(countdown.seconds).padStart(2, '0'),
      progress: ((60 - countdown.seconds) / 60) * 100,
      accent: true,
    },
  ];

  return (
    <section
      aria-label="Event Countdown"
      className="surface-stone border-b border-[var(--border-light)] py-10 md:py-14"
    >
      <div className="container-editorial flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="flex items-start gap-4 max-w-md">
          <div className="w-12 h-12 rounded-xl border border-[var(--border-light-strong)] bg-[var(--bg-white)] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-[var(--brand-accent)]" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--brand-gold)]">
              <CalendarClock className="w-3.5 h-3.5 text-[var(--brand-accent)]" aria-hidden="true" />
              <span>Launch Countdown</span>
            </div>
            <p className="font-display font-bold text-xl sm:text-2xl text-[var(--text-dark)]">
              V-LaunchPad 2027
            </p>
            <p className="text-sm text-[var(--text-dark-muted)]">
              {countdown.status === 'coming-soon'
                ? 'Official 6th Edition date will be announced shortly by VIT-AP University.'
                : countdown.status === 'live'
                  ? 'V-LaunchPad 2027 Summit is underway at VIT-AP University.'
                  : `Counting down to ${EVENT_CONFIG.eventDateDisplay}.`}
            </p>
          </div>
        </div>

        {countdown.status === 'coming-soon' ? (
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-5 py-3 rounded-lg border border-[var(--brand-accent)]/30 bg-[var(--bg-white)]">
              <span className="font-display font-bold text-lg text-[var(--brand-accent)]">
                Coming Soon
              </span>
            </div>
            <Link
              to="/schedule"
              className="touch-target inline-flex items-center px-4 py-2.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-sm font-medium text-[var(--text-dark)] hover:bg-[var(--bg-paper)] transition-colors"
            >
              View Schedule Status
            </Link>
          </div>
        ) : (
          <div
            className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-5 w-full lg:w-auto"
            role="timer"
            aria-live="off"
          >
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.32, delay: idx * 0.04, ease: EASE_OUT }}
                className={`group relative overflow-hidden min-w-0 sm:min-w-[112px] md:min-w-[132px] px-2 py-4 sm:px-5 sm:py-6 rounded-2xl border bg-[var(--bg-white)] text-center transition-[transform,border-color] duration-200 hover:-translate-y-1 ${
                  unit.accent
                    ? 'border-[var(--brand-accent)]/45 hover:border-[var(--brand-accent)]'
                    : 'border-[var(--border-light-strong)] hover:border-[var(--brand-gold)]/60'
                }`}
              >
                {/* Top subtle hairline accent rule */}
                <span
                  aria-hidden="true"
                  className={`block h-[2px] w-8 mx-auto mb-2 sm:mb-3 rounded-full ${
                    unit.accent ? 'bg-[var(--brand-accent)]' : 'bg-[var(--border-light-strong)] group-hover:bg-[var(--brand-gold)]'
                  } transition-colors duration-200`}
                />

                <div className="relative h-9 sm:h-12 md:h-14 flex items-center justify-center overflow-hidden">
                  {reducedMotion ? (
                    <span
                      className={`font-mono-tech font-bold text-2xl sm:text-4xl md:text-5xl tabular-nums ${
                        unit.accent ? 'text-[var(--brand-accent)]' : 'text-[var(--text-dark)]'
                      }`}
                    >
                      {unit.value}
                    </span>
                  ) : (
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={unit.value}
                        initial={{ y: -18, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 18, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className={`block font-mono-tech font-bold text-2xl sm:text-4xl md:text-5xl tabular-nums ${
                          unit.accent ? 'text-[var(--brand-accent)]' : 'text-[var(--text-dark)]'
                        }`}
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                  )}
                </div>

                <div className="text-[11px] sm:text-xs font-semibold text-[var(--text-dark-muted)] mt-1 sm:mt-2">
                  {unit.label}
                </div>

                {/* Live bottom sweep progress bar */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 inset-x-0 h-[3px] bg-[var(--bg-stone)]"
                >
                  <div
                    className={`h-full w-full origin-left transition-transform duration-700 ease-out ${
                      unit.accent ? 'bg-[var(--brand-accent)]' : 'bg-[var(--brand-gold)]/45'
                    }`}
                    style={{ transform: `scaleX(${(unit.progress / 100).toFixed(2)})` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
