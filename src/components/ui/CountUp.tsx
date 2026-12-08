import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * Counts a figure up from zero the first time it scrolls into view ("600+" counts 0 → 600,
 * keeping the "+"). Text that doesn't start with a number shows as is. Reduced motion: no count.
 * The final value is always in the accessible text, so screen readers never hear the count.
 */
export function CountUp({ value, duration = 1.4 }: { value: string; duration?: number }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotionPreference();
  const [shown, setShown] = useState(target === null || reducedMotion ? target : 0);

  useEffect(() => {
    if (target === null || reducedMotion) {
      setShown(target);
      return;
    }
    if (!inView) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target, reducedMotion, duration]);

  if (target === null) return <>{value}</>;
  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {shown}
        {suffix}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
