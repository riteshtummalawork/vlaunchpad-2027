import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * Branded entrance overlay that settles rapidly (~480ms) and never blocks pointer/keyboard access.
 */
export function LaunchLoader() {
  const reducedMotion = useReducedMotionPreference();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem('vlp27_intro_seen');
  });

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    if (!visible) return;

    window.sessionStorage.setItem('vlp27_intro_seen', '1');
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[120] pointer-events-none flex items-center justify-center bg-[var(--bg-paper)]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-2 px-6 text-center"
          >
            <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[var(--text-dark)]">
              V-LaunchPad <span className="text-[var(--brand-accent)]">2027</span>
            </div>
            <span className="text-sm font-medium text-[var(--text-dark-muted)]">
              VIT-AP University, 6th Edition
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
