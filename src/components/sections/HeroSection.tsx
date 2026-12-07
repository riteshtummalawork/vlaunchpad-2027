import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '@/data/event';
import { RegistrationButton } from '@/components/ui/RegistrationButton';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

export function HeroSection() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section className="panel relative isolate h-[82svh] min-h-[560px] md:h-[min(88svh,860px)] text-[var(--on-dark)]">
      <picture className="absolute inset-0 -z-10">
        <source srcSet="/assets/graphics/vitap-campus.webp" type="image/webp" />
        <img
          src="/assets/graphics/vitap-campus.jpg"
          alt="VIT-AP University campus, Amaravati"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
      </picture>
      {/* The one gradient DESIGN.md allows: a bottom fade so white text stays legible. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: 'linear-gradient(to top, rgba(22,25,31,0.92) 0%, rgba(22,25,31,0.55) 38%, rgba(22,25,31,0) 68%)' }}
      />

      <div className="h-full flex flex-col justify-between p-4 sm:p-6 md:p-10">
        <div className="self-start inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[var(--radius-md)] bg-[var(--white)] px-4 py-3">
          <img src="/assets/logos/vsb-hero-logo.png" alt="VIT-AP School of Business (VSB)" width={122} height={36} className="h-6 sm:h-8 w-auto" />
          <img src="/assets/logos/iiec-hero-logo.png" alt="IIEC, Innovation, Incubation and Entrepreneurship Cell" width={107} height={40} className="h-6 sm:h-8 w-auto" />
          <img src="/assets/logos/vtbif-hero-logo.png" alt="V-TBIF" width={64} height={48} className="h-7 sm:h-9 w-auto" />
          <span className="text-sm font-medium text-[var(--muted)]">
            {EVENT_CONFIG.editionLabel}, {EVENT_CONFIG.organisers.host}
          </span>
        </div>

        <div className="flex flex-col gap-6">
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
            className="display text-[var(--on-dark)]"
          >
            <span className="whitespace-nowrap">V-LaunchPad</span> 2027
          </motion.h1>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <p className="lead max-w-[44ch] text-[var(--on-dark)]">
              {EVENT_CONFIG.tagline}. {EVENT_CONFIG.eventDateDisplay.replace(/\s*\(.*\)$/, '')}, {EVENT_CONFIG.venue.name}.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <RegistrationButton size="lg" className="w-full sm:w-auto" />
              <Link to="/about" className="btn btn-light w-full sm:w-auto">
                Explore V-LaunchPad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
