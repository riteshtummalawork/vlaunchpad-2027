import { Link } from 'react-router-dom';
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

  const statusLine =
    countdown.status === 'coming-soon'
      ? 'Official 6th Edition date will be announced shortly by VIT-AP University.'
      : countdown.status === 'live'
        ? 'V-LaunchPad 2027 Summit is underway at VIT-AP University.'
        : `Counting down to ${EVENT_CONFIG.eventDateDisplay}.`;

  return (
    <section aria-label="Event countdown" className="surface-paper border-b-2 border-[var(--ink)]">
      <div className="container-editorial grid lg:grid-cols-12">
        <div className="lg:col-span-3 py-6 lg:py-8 lg:pr-6 lg:border-r-2 lg:border-[var(--ink)]">
          <p className="text-sm font-semibold text-[var(--ink)]">Countdown</p>
          <p className="mt-1 text-sm text-[var(--muted)] max-w-[32ch]">{statusLine}</p>
        </div>

        {countdown.status === 'coming-soon' ? (
          <div className="lg:col-span-9 py-6 lg:py-8 lg:pl-6 flex flex-wrap items-center gap-4 border-t-2 lg:border-t-0 border-[var(--ink)]">
            <span className="font-display text-4xl text-[var(--ink)]">Coming soon</span>
            <Link to="/schedule" className="btn btn-outline">
              View schedule status
            </Link>
          </div>
        ) : (
          <div
            className="lg:col-span-9 grid grid-cols-4 border-t-2 lg:border-t-0 border-[var(--ink)]"
            role="timer"
            aria-live="off"
          >
            {units.map((unit, idx) => (
              <div
                key={unit.label}
                className={`py-6 lg:py-8 px-2 sm:px-6 ${idx > 0 ? 'border-l border-[var(--ink)]' : 'lg:pl-6'}`}
              >
                <span
                  className="block font-display tabular text-[var(--ink)] leading-none"
                  style={{ fontSize: 'clamp(2rem, 6vw, 5rem)' }}
                >
                  {unit.value}
                </span>
                <span className="block mt-2 text-xs sm:text-sm text-[var(--muted)]">{unit.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
