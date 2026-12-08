import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LaunchLoader } from '@/components/animations/LaunchLoader';
import { RouteProgressBar } from '@/components/animations/RouteProgressBar';

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    // reducedMotion="user": with reduced motion on, framer-motion drops every
    // transform and layout animation and keeps only short opacity fades.
    // The page change itself lives in App.tsx (AnimatedRoutes), which scrolls
    // to the top once the old page has faded out.
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col bg-[var(--paper)] text-[var(--ink)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <LaunchLoader />
        <RouteProgressBar />
        <Navbar />

        <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
          {children}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
