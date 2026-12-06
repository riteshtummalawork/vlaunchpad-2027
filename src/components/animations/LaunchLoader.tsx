import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

const TOTAL_MS = 2450;
const ORBIT_CX = 240;
const ORBIT_CY = 140;
const ORBIT_RX = 208;
const ORBIT_RY = 72;

// Precompute smooth launch + clockwise 360deg orbital keyframes in rotated SVG space
const LAUNCH_KEYFRAMES = (() => {
  const x: number[] = [];
  const y: number[] = [];
  const rotate: number[] = [];
  const scale: number[] = [];
  const times: number[] = [];

  // Phase 1: Vertical entry to center (t = 0.00 -> 0.16)
  x.push(240, 240);
  y.push(248, 138);
  rotate.push(0, 0);
  scale.push(1.35, 1.45);
  times.push(0, 0.16);

  // Phase 2: Curve up-right into top orbital apex (240, 68) (t = 0.16 -> 0.34)
  x.push(234, 240);
  y.push(96, 68);
  rotate.push(35, 90);
  scale.push(1.2, 0.95);
  times.push(0.25, 0.34);

  // Phase 3: Complete clockwise elliptical orbit around heading (t = 0.34 -> 0.80)
  const steps = 28;
  for (let i = 1; i <= steps; i++) {
    const frac = i / steps;
    const theta = -Math.PI / 2 + frac * Math.PI * 2;
    const px = ORBIT_CX + ORBIT_RX * Math.cos(theta);
    const py = ORBIT_CY + ORBIT_RY * Math.sin(theta);
    const dx = -ORBIT_RX * Math.sin(theta);
    const dy = ORBIT_RY * Math.cos(theta);
    // Pointing UP = 0deg; velocity tangent angle + 90deg aligns rocket nose forward continuously
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    const continuousDeg = deg < 0 ? deg + 360 : deg;
    const normalizedDeg = i > steps * 0.5 && continuousDeg < 180 ? continuousDeg + 360 : continuousDeg;

    x.push(Number(px.toFixed(1)));
    y.push(Number(py.toFixed(1)));
    rotate.push(Number(normalizedDeg.toFixed(1)));
    scale.push(0.95);
    times.push(Number((0.34 + frac * 0.46).toFixed(3)));
  }

  // Phase 4: Hold settled at top orbital apex until exit fade
  x.push(240);
  y.push(68);
  rotate.push(450);
  scale.push(0.95);
  times.push(1);

  return { x, y, rotate, scale, times };
})();

/**
 * First-visit branded entrance:
 * 1) Rocket appears first & ascends,
 * 2) V-LaunchPad 2027 heading reveals at center stage,
 * 3) Orbit ring draws around the heading as the rocket traces the full perimeter.
 * Never blocks pointer/keyboard focus and respects prefers-reduced-motion.
 */
export function LaunchLoader() {
  const reducedMotion = useReducedMotionPreference();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem('vlp27_orbit_intro_seen');
  });

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    if (!visible) return;

    window.sessionStorage.setItem('vlp27_orbit_intro_seen', '1');
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, TOTAL_MS);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="launch-intro-overlay"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[120] pointer-events-none flex items-center justify-center bg-[var(--bg-paper)] px-4"
        >
          <div className="relative w-[min(92vw,520px)] aspect-[480/280] flex items-center justify-center">
            <svg
              viewBox="0 0 480 280"
              className="absolute inset-0 w-full h-full overflow-visible"
              aria-hidden="true"
            >
              <g transform={`rotate(-8 ${ORBIT_CX} ${ORBIT_CY})`}>
                {/* Vertical launch trail visible during Step 1 */}
                <motion.line
                  x1={240}
                  y1={250}
                  x2={240}
                  y2={110}
                  stroke="var(--brand-accent)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [0, 0.55, 0] }}
                  transition={{ duration: 0.85, times: [0, 0.55, 1], ease: 'easeOut' }}
                />

                {/* Secondary subtle dashed orbital guide */}
                <motion.path
                  d={`M ${ORBIT_CX} ${ORBIT_CY - ORBIT_RY - 8} A ${ORBIT_RX + 12} ${ORBIT_RY + 8} 0 1 1 ${ORBIT_CX - 0.1} ${ORBIT_CY - ORBIT_RY - 8} Z`}
                  fill="none"
                  stroke="var(--brand-gold)"
                  strokeWidth="1"
                  strokeOpacity="0.32"
                  strokeDasharray="3 6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 0.88, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Primary orbit ring traced directly behind the orbiting rocket (Step 3) */}
                <motion.path
                  d={`M ${ORBIT_CX} ${ORBIT_CY - ORBIT_RY} A ${ORBIT_RX} ${ORBIT_RY} 0 1 1 ${ORBIT_CX - 0.1} ${ORBIT_CY - ORBIT_RY} Z`}
                  fill="none"
                  stroke="var(--brand-accent)"
                  strokeWidth="2"
                  strokeOpacity="0.85"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 0.82, duration: 1.1, ease: 'linear' }}
                />

                {/* Geometric Rocket silhouette animating from vertical launch -> orbit around heading */}
                <motion.g
                  initial={{ x: 240, y: 248, rotate: 0, scale: 1.35, opacity: 0 }}
                  animate={{
                    x: LAUNCH_KEYFRAMES.x,
                    y: LAUNCH_KEYFRAMES.y,
                    rotate: LAUNCH_KEYFRAMES.rotate,
                    scale: LAUNCH_KEYFRAMES.scale,
                    opacity: [0, 1, 1, 1],
                  }}
                  transition={{
                    duration: 2.35,
                    times: LAUNCH_KEYFRAMES.times,
                    ease: 'linear',
                    opacity: { duration: 0.25, times: [0, 0.08, 0.85, 1] },
                  }}
                >
                  {/* Exhaust plume */}
                  <polygon points="-4,11 4,11 0,21" fill="var(--brand-accent)" opacity="0.85" />
                  {/* Left & right fins */}
                  <polygon points="-5,4 -11,11 -4,10" fill="var(--brand-gold)" />
                  <polygon points="5,4 11,11 4,10" fill="var(--brand-gold)" />
                  {/* Rocket body & nose */}
                  <path d="M0 -15 C4 -9 6 -1 5 10 L-5 10 C-6 -1 -4 -9 0 -15 Z" fill="var(--text-dark)" />
                  <path d="M0 -15 C2.8 -10.5 4.2 -6.5 4.7 -3 L-4.7 -3 C-4.2 -6.5 -2.8 -10.5 0 -15 Z" fill="var(--brand-accent)" />
                  {/* Porthole */}
                  <circle cx="0" cy="2" r="2.1" fill="var(--bg-white)" />
                </motion.g>
              </g>
            </svg>

            {/* Step 2: Main Heading & Institution Label reveal inside the center */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.45, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col items-center gap-1.5 px-6 text-center"
            >
              <div className="font-display font-extrabold text-xl sm:text-3xl md:text-4xl tracking-tight text-[var(--text-dark)] whitespace-nowrap">
                V-LAUNCHPAD <span className="text-[var(--brand-accent)]">2027</span>
              </div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65, duration: 0.3 }}
                className="text-xs sm:text-sm font-medium text-[var(--text-dark-muted)]"
              >
                VIT-AP University, 6th Edition
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
