import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LaunchLoader } from '@/components/animations/LaunchLoader';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const location = useLocation();
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg-obsidian)] text-[var(--text-light)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <LaunchLoader />
      <Navbar />

      <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
        {reducedMotion ? (
          <div key={location.pathname}>{children}</div>
        ) : (
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
