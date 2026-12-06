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
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section
      ref={sectionRef}
      className="relative mt-[112px] min-h-[calc(100dvh-112px)] py-8 sm:py-10 md:py-12 flex items-center justify-center surface-paper overflow-hidden border-b border-[var(--border-light)]"
    >
      {/* Official VIT-AP University Campus Background Photo with subtle architectural zoom & scroll parallax */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        initial={reducedMotion ? false : { scale: 1.14, opacity: 0.85 }}
        animate={{ scale: 1.08, opacity: 1 }}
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
            className="w-full h-full object-cover object-center opacity-100"
          />
        </picture>
      </motion.div>

      {/* Light Radial & Vertical Paper Scrim: keeps campus photo vivid & clearly visible while maintaining center contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 64% 56% at 50% 48%, rgba(250,250,248,0.45) 0%, rgba(250,250,248,0.18) 58%, rgba(250,250,248,0.0) 100%), linear-gradient(180deg, rgba(250,250,248,0.10) 0%, rgba(250,250,248,0.0) 35%, rgba(250,250,248,0.35) 100%)',
        }}
      />

      <div className="container-editorial relative z-10 w-full flex flex-col items-center text-center">
        <div className="max-w-5xl w-full flex flex-col items-center space-y-4 sm:space-y-5">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          >
            <img
              src="/assets/logos/vsb-hero-logo.png"
              alt="VIT-AP School of Business (VSB)"
              width={122}
              height={36}
              className="h-7 sm:h-9 w-auto object-contain shrink-0"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block h-6 w-px bg-[var(--border-light-strong)] shrink-0"
            />
            <img
              src="/assets/logos/iiec-hero-logo.png"
              alt="IIEC, Innovation, Incubation and Entrepreneurship Cell"
              width={107}
              height={40}
              className="h-7 sm:h-9 w-auto object-contain shrink-0"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block h-6 w-px bg-[var(--border-light-strong)] shrink-0"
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
            className="w-full flex flex-col items-center space-y-2.5 sm:space-y-3"
          >
            <h1 className="group relative flex justify-center w-full transition-transform duration-300 ease-out hover:-translate-y-1">
              <span className="sr-only">V-LaunchPad 2027</span>
              <img
                src="/assets/logos/V-Launchpad%202027%20Rocket%20Logo.png"
                alt="V-LaunchPad 2027"
                width={2172}
                height={724}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full max-w-[340px] sm:max-w-[540px] md:max-w-[650px] lg:max-w-[740px] h-auto object-contain drop-shadow-[0_4px_14px_rgba(255,255,255,0.55)] select-none"
              />
            </h1>

            {/* Expanding centered institutional divider + triad motto */}
            <motion.div
              initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
              className="w-20 h-0.5 bg-[var(--brand-accent)]/70 origin-center rounded-full"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm font-semibold text-[var(--brand-gold)]">
              Ideate, Validate, Launch
            </p>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: EASE_OUT }}
            className="flex flex-wrap items-center justify-center gap-3 pt-0.5"
          >
            <RegistrationButton size="md" />
            <Link
              to="/about"
              className="touch-target inline-flex items-center gap-1.5 px-5 py-3 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-[var(--text-dark)] hover:bg-[var(--bg-stone)] hover:-translate-y-0.5 transition-[background-color,transform] duration-200 font-semibold text-sm"
            >
              <span>Explore V-LaunchPad</span>
              <ArrowDownRight className="w-3.5 h-3.5 text-[var(--brand-accent)]" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT }}
            className="pt-1 w-full max-w-xl mx-auto grid gap-3 sm:grid-cols-2"
          >
            <div className="flex items-start gap-2.5 text-left rounded-lg border border-[var(--border-light-strong)] bg-[var(--bg-white)]/90 px-3.5 py-2.5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-accent)]/50">
              <Calendar className="w-3.5 h-3.5 text-[var(--brand-accent)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="text-[11px] text-[var(--text-dark-muted)]">Summit Date</div>
                <div className="text-xs sm:text-[13px] font-semibold text-[var(--text-dark)]">
                  {EVENT_CONFIG.eventDateDisplay}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-left rounded-lg border border-[var(--border-light-strong)] bg-[var(--bg-white)]/90 px-3.5 py-2.5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-gold)]/50">
              <MapPin className="w-3.5 h-3.5 text-[var(--brand-gold)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="text-[11px] text-[var(--text-dark-muted)]">Venue</div>
                <div className="text-xs sm:text-[13px] font-semibold text-[var(--text-dark)]">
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
