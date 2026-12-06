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
      className="surface-stone border-b border-[var(--border-light)] py-8 md:py-10"
    >
      <div className="container-editorial flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg border border-[var(--border-light-strong)] bg-[var(--bg-white)] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-[var(--brand-accent)]" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--text-dark)]">
              V-LaunchPad 2027 Countdown
            </p>
            <p className="text-sm text-[var(--text-dark-muted)] mt-1">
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
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4" role="timer" aria-live="off">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="min-w-[66px] sm:min-w-[84px] px-3 py-2.5 rounded-lg border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-center"
              >
                <div
                  className={`font-mono-tech font-semibold text-xl sm:text-3xl ${
                    unit.label === 'Seconds' ? 'text-[var(--brand-accent)]' : 'text-[var(--text-dark)]'
                  }`}
                >
                  {unit.value}
                </div>
                <div className="text-xs text-[var(--text-dark-muted)] mt-0.5">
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
