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

  return (
    <section aria-label="Event countdown" className="panel">
      <div className="panel-inner !py-8 md:!py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <p className="h3">
            {countdown.status === 'live' ? 'The summit is live' : 'Countdown to the summit'}
          </p>
          <p className="mt-1 text-[var(--muted)]">{EVENT_CONFIG.eventDateDisplay}</p>
        </div>

        {countdown.status === 'coming-soon' ? (
          <Link to="/schedule" className="btn btn-dark">
            Date to be announced
          </Link>
        ) : (
          <div className="grid grid-cols-4 gap-4 sm:gap-10" role="timer" aria-live="off">
            {units.map((unit) => (
              <div key={unit.label}>
                <span className="block tabular font-semibold leading-none tracking-[-0.04em]" style={{ fontSize: 'clamp(2.25rem, 5.5vw, 4.5rem)' }}>
                  {unit.value}
                </span>
                <span className="block mt-2 text-sm text-[var(--muted)]">{unit.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
