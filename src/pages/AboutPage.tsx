import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { RegistrationButton } from '@/components/ui/RegistrationButton';
import { RevealText } from '@/components/animations/RevealText';

export default function AboutPage() {
  usePageMeta({
    title: 'About V-LaunchPad',
    description:
      'Discover the vision, academic foundation, and national startup pitching mission behind V-LaunchPad 2027 — 6th Edition at VIT-AP University.',
    path: '/about',
  });

  return (
    <>
      <PageHeader
        eyebrow="About V-LaunchPad · 6th Edition"
        title="The Launch"
        italicWord="Philosophy"
        subtitle={EVENT_CONFIG.description}
        breadcrumbLabel="About V-LaunchPad"
      />

      <section className="surface-ivory py-20 md:py-28 border-b border-[var(--border-light)]">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <RevealText>
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                Why V-LaunchPad Exists
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-dark)] mt-3">
                Bridging university research and commercial ventures.
              </h2>
            </RevealText>
          </div>

          <div className="lg:col-span-7 space-y-6 text-[var(--text-dark-muted)] text-base sm:text-lg leading-relaxed">
            <p>
              Across campuses in India, compelling technical prototypes and social-impact ideas often stall between classroom concept and market launch. V-LaunchPad was created at VIT-AP University to close that gap with structured business mentorship, live jury stress-testing, and investor exposure.
            </p>
            <p>
              Now entering its <strong className="text-[var(--text-dark)]">6th Edition in 2027</strong>, the summit brings together undergraduate founders, postgraduate innovators, and early-stage ventures across five high-impact thematic tracks.
            </p>

            <div className="pt-4 grid gap-4 sm:grid-cols-3 border-t border-[var(--border-light)]">
              <div>
                <div className="font-mono-tech text-xs text-[var(--brand-accent)]">PHASE 01</div>
                <div className="font-display font-bold text-xl text-[var(--text-dark)] mt-1">Ideate</div>
                <p className="text-sm mt-1">Sharpen problem discovery and value propositions.</p>
              </div>
              <div>
                <div className="font-mono-tech text-xs text-[var(--brand-gold)]">PHASE 02</div>
                <div className="font-display font-bold text-xl text-[var(--text-dark)] mt-1">Validate</div>
                <p className="text-sm mt-1">Test unit economics with mentors and practitioners.</p>
              </div>
              <div>
                <div className="font-mono-tech text-xs text-[var(--text-dark)]">PHASE 03</div>
                <div className="font-display font-bold text-xl text-[var(--text-dark)] mt-1">Launch</div>
                <p className="text-sm mt-1">Pitch prototypes live before national jury &amp; investors.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-obsidian py-16 md:py-24">
        <div className="container-editorial flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Explore the institutions and tracks behind the 6th Edition.
            </h2>
            <p className="text-[var(--text-light-muted)] text-sm sm:text-base">
              Learn about VIT-AP School of Business, IIEC, and the five venture domains open for 2027.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/competition"
              className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border-dark-strong)] text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              <span>Competition &amp; Tracks</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <RegistrationButton />
          </div>
        </div>
      </section>
    </>
  );
}
