import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '@/utils/seo';

export default function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page on V-LaunchPad 2027 could not be located.',
    path: '/404',
  });

  return (
    <section className="surface-paper min-h-[82dvh] pt-32 pb-20 flex items-center">
      <div className="container-editorial max-w-3xl text-center space-y-6">
        <h1 className="font-display font-extrabold text-5xl sm:text-7xl text-[var(--text-dark)]">
          Page Not Found
        </h1>

        <p className="text-[var(--text-dark-muted)] text-base sm:text-lg max-w-xl mx-auto">
          The requested page does not exist on the V-LaunchPad 2027 portal.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            to="/"
            className="touch-target inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[var(--brand-accent)] text-[var(--text-on-accent)] font-semibold text-sm hover:bg-[var(--brand-accent-hover)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/competition"
            className="touch-target inline-flex items-center px-5 py-3.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-[var(--text-dark)] text-sm font-semibold hover:bg-[var(--bg-stone)] transition-colors"
          >
            Competition &amp; Tracks
          </Link>
          <Link
            to="/register"
            className="touch-target inline-flex items-center px-5 py-3.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-[var(--text-dark)] text-sm font-semibold hover:bg-[var(--bg-stone)] transition-colors"
          >
            Registration
          </Link>
        </div>
      </div>
    </section>
  );
}
