import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RegistrationButton } from '@/components/ui/RegistrationButton';
import { RevealText } from '@/components/animations/RevealText';

export function FinalCtaSection() {
  return (
    <section className="surface-obsidian py-24 md:py-32 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-30 blur-3xl"
        style={{
          background: 'radial-gradient(ellipse at center bottom, rgba(226,78,27,0.5), transparent 70%)',
        }}
      />

      <div className="container-editorial relative z-10 text-center max-w-4xl mx-auto space-y-7">
        <RevealText>
          <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[var(--brand-gold)]">
            6th Edition · VIT-AP University, Amaravati
          </p>
          <h2
            className="font-display font-extrabold text-white mt-4 uppercase"
            style={{ fontSize: 'var(--text-h1)' }}
          >
            Ready to step onto the{' '}
            <span className="font-serif-accent font-normal text-[var(--brand-accent)] lowercase">
              launchpad?
            </span>
          </h2>
          <p className="text-[var(--text-light-muted)] text-base sm:text-lg max-w-2xl mx-auto mt-5 leading-relaxed">
            Review the competition tracks, check eligibility guidelines, and prepare your venture brief ahead of the 2027 cohort launch.
          </p>
        </RevealText>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <RegistrationButton size="lg" />
          <Link
            to="/contact"
            className="touch-target inline-flex items-center gap-2 px-6 py-4 rounded-md border border-[var(--border-dark-strong)] text-white hover:bg-white/10 transition-colors font-semibold text-base"
          >
            <span>Contact Organising Desk</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
