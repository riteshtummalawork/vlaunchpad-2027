import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  type MotionValue,
} from 'framer-motion';
import { EVENT_CONFIG } from '@/data/event';
import { LINKS_CONFIG } from '@/data/links';
import { COMPETITION_TRACKS } from '@/data/competition';
import { HOST_LOGOS } from '@/data/hostLogos';
import { HERO_IMAGES, type HeroImage } from '@/data/heroImages';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * DESIGN.md §5.3 (2026-12-08 rework, owner's sketch): nine photos in a 3×3 field behind the
 * white title; host logos in a white column on the right; two button cards.
 * Motion, after vs-goods.store:
 * - On load the three columns race upward like film through a gate and settle into a still 3×3 grid.
 * - At rest the grid stays still. Scrolling down rolls the columns in alternating directions
 *   (outer columns up, middle down), tied to the scroll position; scrolling back to the top
 *   brings the grid back into line.
 * Reduced motion: a still 3×3 grid.
 */

/** Gap between tiles and around the field, in px. Tiles are sized so three fill the height. */
const GAP = 10;

/** `roll`: px of column travel per px scrolled down; the sign sets the direction. */
const COLUMNS: { images: HeroImage[]; roll: number }[] = [
  { images: HERO_IMAGES.slice(0, 3), roll: -1.1 },
  { images: HERO_IMAGES.slice(3, 6), roll: 0.9 },
  { images: HERO_IMAGES.slice(6, 9), roll: -1.4 },
];

function Tile({ image }: { image: HeroImage }) {
  return (
    <div
      className="w-full shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--charcoal)]"
      style={{ height: `calc((100cqh - ${GAP * 4}px) / 3)` }}
    >
      <img
        src={image.src}
        alt=""
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover"
        style={{ objectPosition: image.position }}
      />
    </div>
  );
}

function wrap(value: number, length: number) {
  if (length <= 0) return 0;
  return -(((-value % length) + length) % length);
}

function RollingColumn({
  column,
  index,
  scrollY,
}: {
  column: (typeof COLUMNS)[number];
  index: number;
  scrollY: MotionValue<number>;
}) {
  const copyRef = useRef<HTMLDivElement>(null);
  const copyHeight = useRef(0);
  const intro = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const el = copyRef.current;
    if (!el) return;
    const measure = () => {
      copyHeight.current = el.offsetHeight;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    // Film-tape entrance: start two and a half reels below and spin up into place.
    intro.set(el.offsetHeight * 2.5 + index * el.offsetHeight * 0.4);
    const controls = animate(intro, 0, { duration: 1.6 + index * 0.15, ease: [0.16, 1, 0.3, 1] });
    return () => {
      ro.disconnect();
      controls.stop();
    };
  }, [index, intro]);

  useAnimationFrame(() => {
    const pushed = Math.max(0, scrollY.get()) * column.roll;
    // Wrapped into one copy's height; the track holds three copies, so the field never shows a seam.
    y.set(wrap(pushed + intro.get(), copyHeight.current));
  });

  const copy = (key: string, ref?: React.Ref<HTMLDivElement>) => (
    <div key={key} ref={ref} className="flex flex-col" style={{ gap: GAP, paddingBottom: GAP }}>
      {column.images.map((image) => (
        <Tile key={`${key}-${image.id}`} image={image} />
      ))}
    </div>
  );

  return (
    <div className="h-full overflow-hidden">
      <motion.div style={{ y }} className="will-change-transform">
        {copy('a', copyRef)}
        {copy('b')}
        {copy('c')}
      </motion.div>
    </div>
  );
}

/**
 * Hero button card. Hover/focus (generated with AnimatedWebs, ported): a deeper fill sweeps in from
 * the left, the label rolls up to a second line that says what happens next, and an arrow eases in.
 * No lift, scale or glow. Reduced motion: the line swaps with no slide or sweep.
 */
function ButtonCard({
  to,
  title,
  hoverLine,
  tone,
}: {
  to: string;
  title: string;
  hoverLine: string;
  tone: 'crimson' | 'light';
}) {
  const crimson = tone === 'crimson';
  const ease = 'duration-[350ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none';
  const on = 'group-hover:translate-x-0 group-focus-visible:translate-x-0';
  return (
    <Link
      to={to}
      className={`group relative flex h-16 items-center overflow-hidden rounded-[var(--radius-md)] px-6 ring-1 ring-inset ring-transparent transition-shadow ${ease} hover:ring-current/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--white)] ${
        crimson ? 'bg-[var(--brand-accent)] text-[var(--text-on-accent)]' : 'bg-[var(--white)] text-[var(--ink)]'
      }`}
    >
      {/* Sweep */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full transition-transform ${ease} ${on} ${
          crimson ? 'bg-[var(--brand-accent-hover)]' : 'bg-[var(--bg-stone)]'
        }`}
      />
      {/* Rolling label: the title, then the line under it slides up into view */}
      <span className="relative block h-[1.4em] overflow-hidden pr-10 text-lg font-semibold leading-[1.4]">
        <span
          className={`block transition-transform ${ease} group-hover:-translate-y-full group-focus-visible:-translate-y-full`}
        >
          {title}
        </span>
        <span
          aria-hidden="true"
          className={`block transition-transform ${ease} group-hover:-translate-y-full group-focus-visible:-translate-y-full`}
        >
          {hoverLine}
        </span>
      </span>
      <ArrowRight
        aria-hidden="true"
        className={`absolute right-5 h-5 w-5 -translate-x-3 opacity-0 transition-[transform,opacity] ${ease} ${on} group-hover:opacity-100 group-focus-visible:opacity-100`}
      />
    </Link>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotionPreference();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  const { isOpen, ctaLabel, closedLabel } = LINKS_CONFIG.registration;
  const dates = EVENT_CONFIG.eventDateDisplay.replace(/\s*\(.*\)$/, '');

  return (
    <section
      ref={sectionRef}
      className="relative isolate grid bg-[var(--charcoal)] text-[var(--on-dark)] lg:grid-cols-[1fr_minmax(220px,22%)]"
    >
      <div className="relative isolate h-[78svh] min-h-[560px] overflow-hidden lg:h-[min(86svh,820px)]">
        {/* Rolling photo field: 3×3 at rest, three tiles per column fill the height. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 grid grid-cols-3"
          style={{ containerType: 'size', gap: GAP, padding: `${GAP}px ${GAP}px 0` }}
        >
          {reducedMotion
            ? COLUMNS.map((column, c) => (
                <div key={c} className="flex flex-col" style={{ gap: GAP }}>
                  {column.images.map((image) => (
                    <Tile key={image.id} image={image} />
                  ))}
                </div>
              ))
            : COLUMNS.map((column, c) => (
                <RollingColumn
                  key={c}
                  column={column}
                  index={c}
                  scrollY={scrollY}
                />
              ))}
        </div>
        {/* A flat dim plus the one allowed bottom fade, so white text reads on any photo. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              'linear-gradient(to top, rgba(22,25,31,0.92) 0%, rgba(22,25,31,0.6) 40%, rgba(22,25,31,0.38) 100%)',
          }}
        />

        <div className="container-editorial flex h-full flex-col justify-end gap-6 py-8 md:py-12">
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
            className="display text-[var(--on-dark)]"
          >
            <span className="whitespace-nowrap">V-LaunchPad</span> 2027
          </motion.h1>
          <p className="lead max-w-[40ch] text-[var(--on-dark)]">
            Pitch your venture in one of {COMPETITION_TRACKS.length} tracks at VIT-AP University,{' '}
            {EVENT_CONFIG.venue.city}. <span className="whitespace-nowrap">{dates}.</span>
          </p>
          <div className="grid gap-3 sm:grid-cols-2 sm:max-w-[620px]">
            <ButtonCard
              to="/register"
              tone="crimson"
              title={isOpen ? ctaLabel : closedLabel}
              hoverLine={isOpen ? 'Start your application' : 'See how registration works'}
            />
            <ButtonCard
              to="/about"
              tone="light"
              title="Explore V-LaunchPad"
              hoverLine="See tracks and prizes"
            />
          </div>
        </div>
      </div>

      {/* Host units: the logos are crimson, so they stand on white. */}
      <aside
        aria-label="Co-hosted by"
        className="grid grid-cols-3 border-t border-[var(--rule)] bg-[var(--white)] lg:grid-cols-1 lg:grid-rows-3 lg:border-t-0 lg:border-l"
      >
        {HOST_LOGOS.map((logo, i) => (
          <div
            key={logo.id}
            className={`flex items-center justify-center px-4 py-6 lg:px-8 ${
              i > 0 ? 'border-l border-[var(--rule)] lg:border-l-0 lg:border-t' : ''
            }`}
          >
            <img
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              loading="eager"
              className={`w-auto max-w-full object-contain ${
                logo.id === 'vtbif' ? 'h-14 sm:h-16 lg:h-24' : 'h-10 sm:h-12 lg:h-16'
              }`}
            />
          </div>
        ))}
      </aside>
    </section>
  );
}
