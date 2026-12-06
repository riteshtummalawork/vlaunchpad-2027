import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RegistrationButton } from '@/components/ui/RegistrationButton';
import { RevealText } from '@/components/animations/RevealText';

export function FinalCtaSection() {
  return (
    <section className="surface-paper py-20 md:py-28">
      <div className="container-editorial">
        <div className="rounded-2xl border border-[var(--border-light-strong)] bg-[var(--bg-white)] p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-6">
          <RevealText>
            <h2
              className="font-display font-extrabold text-[var(--text-dark)]"
              style={{ fontSize: 'var(--text-h1)' }}
            >
              Step onto the LaunchPad
            </h2>
            <p className="text-[var(--text-dark-muted)] text-base sm:text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
              Review the five competition tracks, check eligibility guidelines, and prepare your venture brief ahead of the 2027 cohort launch at VIT-AP University.
            </p>
          </RevealText>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <RegistrationButton size="lg" />
            <Link
              to="/contact"
              className="touch-target inline-flex items-center gap-2 px-6 py-4 rounded-md border border-[var(--border-light-strong)] text-[var(--text-dark)] hover:bg-[var(--bg-stone)] transition-colors font-semibold text-base"
            >
              <span>Contact Organising Desk</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
