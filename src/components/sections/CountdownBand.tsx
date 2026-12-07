import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { useCountdown } from '@/hooks/useCountdown';
import { FlipNumber } from '@/components/ui/FlipDigit';

/** DESIGN.md §5.10: the page's one moving element, on the screen's one crimson band. */
export function CountdownBand() {
  const countdown = useCountdown(EVENT_CONFIG.eventDateISO);

  if (!EVENT_CONFIG.visibility.showCountdown) return null;

  const units = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(countdown.seconds).padStart(2, '0') },
  ];
  const spoken = `${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes and ${countdown.seconds} seconds to go`;

  return (
    <section aria-label="Event countdown" className="bg-[var(--accent)] text-[var(--text-on-accent)]">
      <div className="container-editorial py-8 md:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <p className="h3">
            {countdown.status === 'live' ? 'The summit is live' : 'Countdown to the summit'}
          </p>
          <p className="mt-1 opacity-80">{EVENT_CONFIG.eventDateDisplay}</p>
        </div>

        {countdown.status === 'coming-soon' ? (
          <Link to="/schedule" className="btn btn-light">
            Date to be announced
          </Link>
        ) : (
          <div role="timer" aria-live="off" aria-label={spoken} className="grid grid-cols-4 divide-x divide-white/25">
            {units.map((unit) => (
              <div key={unit.label} className="px-4 sm:px-8 first:pl-0 last:pr-0">
                <span className="block tabular font-semibold tracking-[-0.03em]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>
                  <FlipNumber value={unit.value} />
                </span>
                <span className="block mt-2 text-[length:var(--text-caption)] opacity-80">{unit.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
