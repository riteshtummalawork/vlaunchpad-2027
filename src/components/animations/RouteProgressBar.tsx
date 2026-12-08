import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * DESIGN.md §8: a 2px ink line sweeps across the top of the screen on each
 * route change (ink, not crimson, to keep the accent budget). Skipped on first
 * load, where LaunchLoader already plays.
 */
export function RouteProgressBar() {
  const location = useLocation();
  const [runId, setRunId] = useState(0);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setRunId((n) => n + 1);
  }, [location.pathname]);

  if (runId === 0) return null;

  return (
    <motion.div
      key={runId}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[120] h-[2px] origin-left bg-[var(--ink)] pointer-events-none"
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: [0, 0.65, 1], opacity: [1, 1, 0] }}
      transition={{ duration: 0.6, times: [0, 0.55, 1], ease: [0.2, 0.7, 0.2, 1] }}
    />
  );
}
