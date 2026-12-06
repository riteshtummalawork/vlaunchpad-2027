import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Calendar, MapPin } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { RegistrationButton } from '@/components/ui/RegistrationButton';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPreference();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[86dvh] pt-36 pb-16 md:pt-44 md:pb-24 flex items-center justify-center surface-paper overflow-hidden border-b border-[var(--border-light)]"
    >
      {/* Official VIT-AP University Campus Background Photo with subtle architectural zoom & scroll parallax */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        initial={reducedMotion ? false : { scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE_OUT }}
        style={reducedMotion ? undefined : { y: bgParallaxY }}
      >
        <picture className="block w-full h-full">
          <source srcSet="/assets/graphics/vitap-campus.webp" type="image/webp" />
          <img
            src="/assets/graphics/vitap-campus.jpg"
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-50"
          />
        </picture>
      </motion.div>

      {/* Centered Radial & Vertical Daylight Paper Scrim: preserves building framing while keeping centered text crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 50% 48%, rgba(250,250,248,0.88) 0%, rgba(250,250,248,0.56) 60%, rgba(250,250,248,0.20) 100%), linear-gradient(180deg, rgba(250,250,248,0.42) 0%, rgba(250,250,248,0.06) 35%, rgba(250,250,248,0.74) 100%)',
        }}
      />

      <div className="container-editorial relative z-10 w-full flex flex-col items-center text-center">
        <div className="max-w-4xl w-full flex flex-col items-center space-y-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-3 gap-y-2.5 md:gap-3.5"
          >
            <div className="inline-flex items-center gap-3 shrink-0">
              <img
                src="/assets/logos/vsb-hero-logo.png"
                alt="VIT-AP School of Business (VSB)"
                width={122}
                height={36}
                className="h-7 sm:h-9 w-auto object-contain shrink-0"
              />
              <img
                src="/assets/logos/iiec-hero-logo.png"
                alt="IIEC, Innovation, Incubation and Entrepreneurship Cell"
                width={107}
                height={40}
                className="h-7 sm:h-9 w-auto object-contain shrink-0"
              />
            </div>
            <span
              aria-hidden="true"
              className="hidden md:block h-6 w-px bg-[var(--border-light-strong)] shrink-0"
            />
            <span className="inline-flex items-center px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-xs font-semibold text-[var(--text-dark)] whitespace-nowrap">
              {EVENT_CONFIG.editionLabel}, {EVENT_CONFIG.organisers.host}
            </span>
            <span
              aria-hidden="true"
              className="hidden md:block h-6 w-px bg-[var(--border-light-strong)] shrink-0"
            />
            <img
              src="/assets/logos/vtbif-hero-logo.png"
              alt="V-TBIF, Innovation, Incubation and Entrepreneurship"
              width={64}
              height={48}
              className="h-8 sm:h-11 w-auto object-contain shrink-0"
            />
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            className="space-y-3 flex flex-col items-center"
          >
            <h1
              className="group relative inline-block font-display font-extrabold tracking-tight text-[var(--text-dark)] uppercase leading-[1.02] whitespace-nowrap transition-transform duration-300 ease-out hover:-translate-y-1 cursor-default select-none"
              style={{ fontSize: 'clamp(1.5rem, 5.2vw, 5.25rem)' }}
            >
              <span className="inline-block">V-LAUNCHPAD</span>{' '}
              <span className="inline-block text-[var(--brand-accent)] transition-transform duration-300 group-hover:translate-x-1">
                2027
              </span>
              <span
                aria-hidden="true"
                className="block h-[3px] w-full mt-2 rounded-full bg-[var(--brand-accent)] scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-500 ease-out"
              />
            </h1>

            {/* Expanding centered institutional divider + triad motto */}
            <motion.div
              initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
              className="w-24 h-0.5 bg-[var(--brand-accent)]/70 origin-center rounded-full"
              aria-hidden="true"
            />
            <p className="text-sm sm:text-base font-semibold text-[var(--brand-gold)] pt-1">
              Ideate, Validate, Launch
            </p>
          </motion.div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
            className="max-w-2xl mx-auto text-[var(--text-dark)]/85 leading-relaxed"
            style={{ fontSize: 'var(--text-body-lg)' }}
          >
            {EVENT_CONFIG.subtitle} Co-hosted by{' '}
            <span className="text-[var(--text-dark)] font-semibold">{EVENT_CONFIG.organisers.primaryUnit}</span>,{' '}
            <span className="text-[var(--text-dark)] font-semibold">{EVENT_CONFIG.organisers.coHostUnit}</span>, and{' '}
            <span className="text-[var(--text-dark)] font-semibold">V-TBIF</span>.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: EASE_OUT }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-1"
          >
            <RegistrationButton size="lg" />
            <Link
              to="/about"
              className="touch-target inline-flex items-center gap-2 px-6 py-4 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-[var(--text-dark)] hover:bg-[var(--bg-stone)] hover:-translate-y-0.5 transition-[background-color,transform] duration-200 font-semibold text-base"
            >
              <span>Explore V-LaunchPad</span>
              <ArrowDownRight className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT }}
            className="pt-4 w-full max-w-2xl mx-auto grid gap-4 sm:grid-cols-2"
          >
            <div className="flex items-start gap-3 text-left rounded-xl border border-[var(--border-light-strong)] bg-[var(--bg-white)]/90 px-4 py-3.5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-accent)]/50">
              <Calendar className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-[var(--text-dark-muted)]">Summit Date</div>
                <div className="text-sm font-semibold text-[var(--text-dark)]">
                  {EVENT_CONFIG.eventDateDisplay}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3 text-left rounded-xl border border-[var(--border-light-strong)] bg-[var(--bg-white)]/90 px-4 py-3.5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-gold)]/50">
              <MapPin className="w-4 h-4 text-[var(--brand-gold)] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-[var(--text-dark-muted)]">Venue</div>
                <div className="text-sm font-semibold text-[var(--text-dark)]">
                  {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.city}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
