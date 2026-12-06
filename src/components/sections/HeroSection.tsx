import { Link } from 'react-router-dom';
import { ArrowDownRight, Calendar, MapPin } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { RegistrationButton } from '@/components/ui/RegistrationButton';

export function HeroSection() {
  return (
    <section className="relative min-h-[86dvh] pt-28 pb-16 md:pt-36 md:pb-24 flex items-center surface-paper overflow-hidden border-b border-[var(--border-light)]">
      {/* Official VIT-AP University Campus Background Photo with Directional Legibility Scrim */}
      <picture aria-hidden="true" className="pointer-events-none absolute inset-0">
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

      {/* Directional Daylight Paper Scrim: protects left text contrast while letting building show clearly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(250,250,248,0.88) 0%, rgba(250,250,248,0.62) 48%, rgba(250,250,248,0.20) 100%), linear-gradient(180deg, rgba(250,250,248,0.40) 0%, rgba(250,250,248,0.05) 35%, rgba(250,250,248,0.72) 100%)',
        }}
      />

      <div className="container-editorial relative z-10 w-full">
        <div className="space-y-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center px-3 py-1.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-xs font-semibold text-[var(--text-dark)]">
              {EVENT_CONFIG.editionLabel}, {EVENT_CONFIG.organisers.host}
            </span>
          </div>

          <div className="space-y-3">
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
                className="block h-[3px] w-full mt-2 rounded-full bg-[var(--brand-accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
              />
            </h1>
            <p className="text-sm sm:text-base font-semibold text-[var(--brand-gold)] pt-1">
              Ideate, Validate, Launch
            </p>
          </div>

          <p
            className="max-w-2xl text-[var(--text-dark)]/85 leading-relaxed"
            style={{ fontSize: 'var(--text-body-lg)' }}
          >
            {EVENT_CONFIG.subtitle} Co-hosted by{' '}
            <span className="text-[var(--text-dark)] font-semibold">{EVENT_CONFIG.organisers.primaryUnit}</span>,{' '}
            <span className="text-[var(--text-dark)] font-semibold">{EVENT_CONFIG.organisers.coHostUnit}</span>, and{' '}
            <span className="text-[var(--text-dark)] font-semibold">V-TBIF</span>.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <RegistrationButton size="lg" />
            <Link
              to="/about"
              className="touch-target inline-flex items-center gap-2 px-6 py-4 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-[var(--text-dark)] hover:bg-[var(--bg-stone)] transition-colors font-semibold text-base"
            >
              <span>Explore V-LaunchPad</span>
              <ArrowDownRight className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
            </Link>
          </div>

          <div className="pt-6 border-t border-[var(--border-light-strong)] grid gap-5 sm:grid-cols-2 max-w-2xl">
            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-[var(--text-dark-muted)]">Summit Date</div>
                <div className="text-sm font-semibold text-[var(--text-dark)]">
                  {EVENT_CONFIG.eventDateDisplay}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[var(--brand-gold)] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-[var(--text-dark-muted)]">Venue</div>
                <div className="text-sm font-semibold text-[var(--text-dark)]">
                  {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.city}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
