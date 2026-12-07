import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '@/data/event';
import { RegistrationButton } from '@/components/ui/RegistrationButton';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

export function HeroSection() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section className="surface-paper pt-[calc(var(--nav-height)+32px)] md:pt-[calc(var(--nav-height)+48px)] border-b-2 border-[var(--ink)]">
      <div className="container-editorial">
        {/* Host logos, on a ruled row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pb-5 border-b-2 border-[var(--ink)]">
          <img
            src="/assets/logos/vsb-hero-logo.png"
            alt="VIT-AP School of Business (VSB)"
            width={122}
            height={36}
            className="h-7 sm:h-9 w-auto object-contain"
          />
          <img
            src="/assets/logos/iiec-hero-logo.png"
            alt="IIEC, Innovation, Incubation and Entrepreneurship Cell"
            width={107}
            height={40}
            className="h-7 sm:h-9 w-auto object-contain"
          />
          <img
            src="/assets/logos/vtbif-hero-logo.png"
            alt="V-TBIF, Innovation, Incubation and Entrepreneurship"
            width={64}
            height={48}
            className="h-8 sm:h-10 w-auto object-contain"
          />
          <span className="sm:ml-auto text-sm font-medium text-[var(--muted)]">
            {EVENT_CONFIG.editionLabel}, {EVENT_CONFIG.organisers.host}
          </span>
        </div>

        <motion.h1
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          className="font-display text-[var(--ink)] pt-8 md:pt-12 pb-8 md:pb-10"
          style={{ fontSize: 'var(--text-hero)', lineHeight: 0.95, letterSpacing: '-0.02em' }}
        >
          V-LaunchPad 2027
        </motion.h1>

        <div className="grid lg:grid-cols-12 border-t-2 border-[var(--ink)]">
          <div className="lg:col-span-7 py-8 md:py-10 lg:pr-10 lg:border-r-2 lg:border-[var(--ink)] flex flex-col gap-6">
            <p className="font-display text-2xl sm:text-3xl text-[var(--ink)]">Ideate, Validate, Launch</p>
            <p className="max-w-[60ch] text-[var(--ink)]" style={{ fontSize: 'var(--text-body-lg)' }}>
              {EVENT_CONFIG.subtitle} Co-hosted by {EVENT_CONFIG.organisers.primaryUnit},{' '}
              {EVENT_CONFIG.organisers.coHostUnit}, and V-TBIF.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <RegistrationButton size="lg" className="w-full sm:w-auto" />
              <Link to="/about" className="btn btn-outline w-full sm:w-auto">
                Explore V-LaunchPad
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 pb-8 lg:py-10 lg:pl-10">
            <picture className="tinted block aspect-[4/3] border-2 border-[var(--ink)]">
              <source srcSet="/assets/graphics/vitap-campus.webp" type="image/webp" />
              <img
                src="/assets/graphics/vitap-campus.jpg"
                alt="VIT-AP University campus, Amaravati"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
        </div>

        {/* Date and venue, as plain text in a ruled row */}
        <dl className="grid sm:grid-cols-2 lg:grid-cols-12 border-t-2 border-[var(--ink)] m-0">
          <div className="lg:col-span-7 py-5 sm:pr-6 lg:pr-10 sm:border-r-2 sm:border-[var(--ink)]">
            <dt className="text-sm text-[var(--muted)]">Summit date</dt>
            <dd className="m-0 mt-1 text-lg font-semibold tabular text-[var(--ink)]">{EVENT_CONFIG.eventDateDisplay}</dd>
          </div>
          <div className="lg:col-span-5 py-5 sm:pl-6 lg:pl-10 border-t-2 sm:border-t-0 border-[var(--ink)]">
            <dt className="text-sm text-[var(--muted)]">Venue</dt>
            <dd className="m-0 mt-1 text-lg font-semibold text-[var(--ink)]">
              {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.city}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
