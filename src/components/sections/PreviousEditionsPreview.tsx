import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PREVIOUS_EDITIONS, SIXTH_EDITION_HIGHLIGHT } from '@/data/previousEditions';
import { SectionHead } from '@/components/ui/SectionHead';
import { useMediaQuery, useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * DESIGN.md §5.7: one strip of years across the full width; titles live on /previous-editions.
 * Hovering (or focusing) a year raises a photo from that edition above it; moving along the strip
 * slides the photo across. Only on devices that can hover.
 *
 * PLACEHOLDER PHOTOS: until an edition has `photos`, it shows a crop of the campus photo.
 */
const PLACEHOLDER = '/assets/graphics/vitap-campus.jpg';
const PLACEHOLDER_POSITIONS = ['10% 60%', '35% 30%', '60% 80%', '85% 40%', '50% 15%', '25% 90%'];

export function PreviousEditionsPreview() {
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotionPreference();
  const [active, setActive] = useState<string | null>(null);

  const years = [
    ...PREVIOUS_EDITIONS.map((ed) => ({
      key: String(ed.editionNumber),
      year: ed.year,
      label: ed.editionLabel,
      upcoming: false,
      photo: ed.photos[0] ?? null,
    })),
    {
      key: 'upcoming',
      year: SIXTH_EDITION_HIGHLIGHT.year,
      label: `${SIXTH_EDITION_HIGHLIGHT.editionLabel}, upcoming`,
      upcoming: true,
      photo: SIXTH_EDITION_HIGHLIGHT.photos[0] ?? null,
    },
  ].sort((a, b) => Number(a.year) - Number(b.year));

  return (
    <section className="panel" aria-labelledby="editions-heading">
      <div className="panel-inner">
        <SectionHead
          id="editions-heading"
          title="V-LaunchPad since 2022"
          actions={
            <Link to="/previous-editions" className="text-link inline-flex items-center min-h-[44px]">
              Past editions
            </Link>
          }
        />
        <ol
          className="grid grid-cols-3 lg:grid-cols-6 border-t border-[var(--rule)] list-none p-0 m-0"
          onMouseLeave={() => setActive(null)}
        >
          {years.map((row, i) => {
            const isActive = canHover && active === row.key;
            return (
              <li key={row.key} className="relative">
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="edition-photo"
                      aria-hidden="true"
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 8 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 38, mass: 0.8 }}
                      className="pointer-events-none absolute bottom-full left-0 z-20 mb-3 w-[260px] overflow-hidden rounded-[var(--radius-md)] bg-[var(--charcoal)]"
                    >
                      <img
                        src={row.photo?.src ?? PLACEHOLDER}
                        alt=""
                        className="aspect-[4/3] w-full object-cover"
                        style={row.photo ? undefined : { objectPosition: PLACEHOLDER_POSITIONS[i % PLACEHOLDER_POSITIONS.length] }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
                <Link
                  to="/previous-editions"
                  onMouseEnter={() => setActive(row.key)}
                  onFocus={() => setActive(row.key)}
                  onBlur={() => setActive(null)}
                  className="group block pt-5 pb-2 pr-4 rounded-[var(--radius-sm)]"
                >
                  <span
                    className={`block tabular font-semibold text-[22px] leading-none tracking-[-0.02em] transition-colors duration-200 motion-reduce:transition-none ${
                      row.upcoming ? 'text-[var(--accent)]' : 'group-hover:text-[var(--accent)]'
                    }`}
                  >
                    {row.year}
                  </span>
                  <span className="mt-2 block text-[length:var(--text-caption)] text-[var(--muted)]">{row.label}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
