import { Link } from 'react-router-dom';
import { ArrowDownRight, Calendar, MapPin } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { RegistrationButton } from '@/components/ui/RegistrationButton';

export function HeroSection() {
  return (
    <section className="relative min-h-[92dvh] pt-28 pb-16 md:pt-36 md:pb-24 flex items-center surface-obsidian overflow-hidden border-b border-[var(--border-dark)]">
      {/* Official VIT-AP University Campus Background Photo at 20% Transparency */}
      <picture aria-hidden="true" className="pointer-events-none absolute inset-0">
        <source srcSet="/assets/graphics/vitap-campus.webp" type="image/webp" />
        <img
          src="/assets/graphics/vitap-campus.jpg"
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-20"
        />
      </picture>

      {/* Subtle Edge Blend into Obsidian */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,9,12,0.45) 0%, rgba(8,9,12,0.15) 45%, rgba(8,9,12,0.85) 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(200,16,46,0.38) 0%, rgba(8,9,12,0) 70%)',
        }}
      />

      <div className="container-editorial relative z-10 w-full">
        <div className="space-y-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--brand-accent)]/45 bg-[var(--brand-accent-soft)] font-mono-tech text-xs uppercase tracking-[0.2em] text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)]" aria-hidden="true" />
              {EVENT_CONFIG.editionLabel}
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
              {EVENT_CONFIG.organisers.host}
            </span>
          </div>

          <div className="space-y-3">
            <h1
              className="group relative inline-block font-display font-extrabold tracking-tight text-[var(--text-light)] uppercase leading-[1.02] whitespace-nowrap transition-transform duration-300 ease-out hover:-translate-y-1 cursor-default select-none"
              style={{ fontSize: 'clamp(1.5rem, 5.2vw, 5.25rem)' }}
            >
              <span className="inline-block transition-colors duration-300 group-hover:text-white">
                V-LAUNCHPAD
              </span>{' '}
              <span className="inline-block text-[var(--brand-accent)] transition-all duration-300 group-hover:text-[var(--brand-gold)] group-hover:translate-x-1">
                2027
              </span>
              <span
                aria-hidden="true"
                className="block h-[3px] w-full mt-2 rounded-full bg-gradient-to-r from-[var(--brand-accent)] via-[var(--brand-gold)] to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
              />
            </h1>
            <p className="font-mono-tech text-sm sm:text-base tracking-[0.28em] uppercase text-[var(--brand-gold)] pt-1">
              {EVENT_CONFIG.tagline}
            </p>
          </div>

          <p
            className="max-w-2xl text-[var(--text-light-muted)] leading-relaxed"
            style={{ fontSize: 'var(--text-body-lg)' }}
          >
            {EVENT_CONFIG.subtitle} Co-hosted by{' '}
            <span className="text-white font-medium">{EVENT_CONFIG.organisers.primaryUnit}</span>,{' '}
            <span className="text-white font-medium">{EVENT_CONFIG.organisers.coHostUnit}</span> &amp;{' '}
            <span className="text-white font-medium">V-TBIF</span>.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <RegistrationButton size="lg" />
            <Link
              to="/about"
              className="touch-target inline-flex items-center gap-2 px-6 py-4 rounded-md border border-[var(--border-dark-strong)] text-white hover:bg-white/10 transition-colors font-semibold text-base"
            >
              <span>Explore V-LaunchPad</span>
              <ArrowDownRight className="w-4 h-4 text-[var(--brand-gold)]" aria-hidden="true" />
            </Link>
          </div>

          {/* Verified Venue & Date */}
          <div className="pt-6 border-t border-[var(--border-dark)] grid gap-5 sm:grid-cols-2 max-w-2xl">
            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-light-muted)]">
                  Summit Date
                </div>
                <div className="text-sm font-medium text-white">{EVENT_CONFIG.eventDateDisplay}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[var(--brand-gold)] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-light-muted)]">
                  Venue
                </div>
                <div className="text-sm font-medium text-white">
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
