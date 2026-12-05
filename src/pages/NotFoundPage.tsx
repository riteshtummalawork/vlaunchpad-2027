import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { usePageMeta } from '@/utils/seo';

export default function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page on V-LaunchPad 2027 could not be located.',
    path: '/404',
  });

  return (
    <section className="surface-obsidian min-h-[82dvh] pt-32 pb-20 flex items-center">
      <div className="container-editorial max-w-3xl text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-dark-strong)] bg-white/[0.04] font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
          <Compass className="w-3.5 h-3.5 text-[var(--brand-accent)]" aria-hidden="true" />
          <span>404 · Trajectory Off Course</span>
        </div>

        <h1 className="font-display font-extrabold text-5xl sm:text-7xl text-white">
          Page Not Found
        </h1>

        <p className="text-[var(--text-light-muted)] text-base sm:text-lg max-w-xl mx-auto">
          The route you requested does not exist on the V-LaunchPad 2027 portal. Return to the main launchpad or jump directly to a core section below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            to="/"
            className="touch-target inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[var(--brand-accent)] text-white font-semibold text-sm hover:bg-[var(--brand-accent-hover)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/competition"
            className="touch-target inline-flex items-center px-5 py-3.5 rounded-md border border-[var(--border-dark-strong)] text-white text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Competition &amp; Tracks
          </Link>
          <Link
            to="/register"
            className="touch-target inline-flex items-center px-5 py-3.5 rounded-md border border-[var(--border-dark-strong)] text-white text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Registration
          </Link>
        </div>
      </div>
    </section>
  );
}
