import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { useCountdown } from '@/hooks/useCountdown';

export function CountdownBand() {
  const countdown = useCountdown(EVENT_CONFIG.eventDateISO);

  if (!EVENT_CONFIG.visibility.showCountdown) return null;

  const units = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section
      aria-label="Event Countdown"
      className="surface-charcoal border-b border-[var(--border-dark)] py-8 md:py-10"
    >
      <div className="container-editorial flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg border border-[var(--border-dark-strong)] bg-white/[0.03] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-[var(--brand-accent)]" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
              Mission Clock · V-LaunchPad 2027
            </p>
            <p className="text-sm text-[var(--text-light-muted)] mt-1">
              {countdown.status === 'coming-soon'
                ? 'Official 6th Edition date will be announced shortly by VIT-AP University.'
                : countdown.status === 'live'
                  ? 'V-LaunchPad 2027 Summit is underway at VIT-AP University.'
                  : `Counting down to ${EVENT_CONFIG.eventDateDisplay}.`}
            </p>
          </div>
        </div>

        {countdown.status === 'coming-soon' ? (
          <div className="flex flex-wrap items-center gap-4">
            <div className="px-5 py-3 rounded-lg border border-[var(--brand-accent)]/40 bg-[var(--brand-accent-soft)]">
              <span className="font-display font-bold text-lg sm:text-xl tracking-wide text-white uppercase">
                Coming Soon
              </span>
            </div>
            <Link
              to="/schedule"
              className="touch-target inline-flex items-center px-4 py-2.5 rounded-md border border-[var(--border-dark-strong)] text-xs font-mono-tech uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
            >
              View Schedule Status
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4" role="timer" aria-live="off">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="min-w-[66px] sm:min-w-[84px] px-3 py-2.5 rounded-lg border border-[var(--border-dark-strong)] bg-[var(--bg-obsidian)] text-center"
              >
                <div className="font-mono-tech font-semibold text-xl sm:text-3xl text-white">
                  {unit.value}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-light-muted)] mt-0.5">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
