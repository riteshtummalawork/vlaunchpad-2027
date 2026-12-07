import { Link } from 'react-router-dom';
import { RegistrationButton } from '@/components/ui/RegistrationButton';

export function FinalCtaSection() {
  return (
    <section className="surface-paper section-pad">
      <div className="container-editorial">
        <div className="border-t-2 border-[var(--ink)] pt-10 md:pt-14 grid lg:grid-cols-12 gap-y-6">
          <h2 className="lg:col-span-8 font-display text-[var(--ink)]" style={{ fontSize: 'var(--text-h1)', lineHeight: 1 }}>
            Step onto the LaunchPad
          </h2>
          <div className="lg:col-span-4 flex flex-col gap-6 lg:pt-3">
            <p className="text-[var(--ink)] max-w-[44ch]">
              Review the five competition tracks, check eligibility guidelines, and prepare your venture brief ahead of
              the 2027 cohort launch at VIT-AP University.
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 sm:items-center lg:items-start xl:items-center">
              <RegistrationButton size="lg" />
              <Link to="/contact" className="inline-flex items-center min-h-[44px] font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]">
                Contact the organising desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
