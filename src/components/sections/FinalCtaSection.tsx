import { Link } from 'react-router-dom';
import { RegistrationButton } from '@/components/ui/RegistrationButton';

export function FinalCtaSection() {
  return (
    <section className="panel">
      <div className="panel-inner !py-16 md:!py-28 flex flex-col gap-10">
        <h2 className="display max-w-[12ch]">Step onto the LaunchPad</h2>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="lead max-w-[44ch] text-[var(--muted)]">
            Review the five competition tracks, check eligibility, and prepare your venture brief for the 2027 cohort.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <RegistrationButton size="lg" />
            <Link to="/contact" className="text-link inline-flex items-center min-h-[44px]">
              Contact the organising desk
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
