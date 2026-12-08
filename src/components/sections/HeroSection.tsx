import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { EVENT_CONFIG } from '@/data/event';
import { LINKS_CONFIG } from '@/data/links';
import { HOST_LOGOS } from '@/data/hostLogos';
import { HERO_IMAGES, type HeroImage } from '@/data/heroImages';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * DESIGN.md §5.3 (2026-12-08 rework, owner's sketch): nine photos roll in three columns behind
 * the white title; the host logos stand in a white column on the right; two button cards.
 * The columns loop on their own (alternating up and down, different speeds) and also drift at
 * different rates as the page scrolls, after vs-goods.store. Reduced motion: a still 3×3 grid.
 */

const COLUMNS: { images: HeroImage[]; direction: 1 | -1; seconds: number; drift: number }[] = [
  { images: HERO_IMAGES.slice(0, 3), direction: -1, seconds: 34, drift: -90 },
  { images: HERO_IMAGES.slice(3, 6), direction: 1, seconds: 42, drift: -40 },
  { images: HERO_IMAGES.slice(6, 9), direction: -1, seconds: 38, drift: -140 },
];

function Tile({ image }: { image: HeroImage }) {
  return (
    <div className="aspect-[3/5] sm:aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--charcoal)]">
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

function RollingColumn({
  column,
  progress,
}: {
  column: (typeof COLUMNS)[number];
  progress: MotionValue<number>;
}) {
  const drift = useTransform(progress, [0, 1], [0, column.drift]);
  // Two copies of the column, so moving by exactly half its height loops without a seam.
  const loop = [...column.images, ...column.images];
  const from = column.direction === -1 ? '0%' : '-50%';
  const to = column.direction === -1 ? '-50%' : '0%';

  return (
    <motion.div style={{ y: drift }} className="h-full">
      <motion.div
        initial={{ y: from }}
        animate={{ y: to }}
        transition={{ duration: column.seconds, ease: 'linear', repeat: Infinity }}
        className="flex flex-col gap-2 sm:gap-3 pb-2 sm:pb-3"
      >
        {loop.map((image, i) => (
          <Tile key={`${image.id}-${i}`} image={image} />
        ))}
      </motion.div>
    </motion.div>
  );
}

function ButtonCard({
  to,
  title,
  detail,
  tone,
}: {
  to: string;
  title: string;
  detail: string;
  tone: 'crimson' | 'light';
}) {
  const toneClass =
    tone === 'crimson'
      ? 'bg-[var(--brand-accent)] text-[var(--text-on-accent)] hover:bg-[var(--brand-accent-hover)]'
      : 'bg-[var(--white)] text-[var(--ink)] hover:bg-[var(--paper)]';
  return (
    <Link
      to={to}
      className={`block rounded-[var(--radius-md)] px-5 py-4 sm:px-6 sm:py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--white)] ${toneClass}`}
    >
      <span className="block text-lg font-semibold leading-tight">{title}</span>
      <span className={`mt-1 block text-sm ${tone === 'crimson' ? 'text-white/80' : 'text-[var(--muted)]'}`}>
        {detail}
      </span>
    </Link>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotionPreference();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  const { isOpen, ctaLabel, closedLabel } = LINKS_CONFIG.registration;
  const dates = EVENT_CONFIG.eventDateDisplay.replace(/\s*\(.*\)$/, '');

  return (
    <section
      ref={sectionRef}
      className="relative isolate grid bg-[var(--charcoal)] text-[var(--on-dark)] lg:grid-cols-[1fr_minmax(220px,22%)]"
    >
      <div className="relative isolate h-[78svh] min-h-[560px] overflow-hidden lg:h-[min(86svh,820px)]">
        {/* Rolling photo field */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 grid grid-cols-3 gap-2 p-2 sm:gap-3 sm:p-3">
          {reducedMotion
            ? COLUMNS.map((column, c) => (
                <div key={c} className="flex flex-col gap-2 sm:gap-3">
                  {column.images.map((image) => (
                    <Tile key={image.id} image={image} />
                  ))}
                </div>
              ))
            : COLUMNS.map((column, c) => <RollingColumn key={c} column={column} progress={scrollYProgress} />)}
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
          <p className="lead max-w-[44ch] text-[var(--on-dark)]">
            {EVENT_CONFIG.tagline}. {dates}, {EVENT_CONFIG.venue.name}.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 sm:max-w-[620px]">
            <ButtonCard
              to="/register"
              tone="crimson"
              title={isOpen ? ctaLabel : closedLabel}
              detail="Enter your team for the 2027 edition"
            />
            <ButtonCard
              to="/about"
              tone="light"
              title="Explore V-LaunchPad"
              detail="Tracks, schedule, prizes and past editions"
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
