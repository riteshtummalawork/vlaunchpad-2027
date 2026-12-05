import { useEffect, useRef, useState } from 'react';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

interface AnimatedCounterProps {
  value: number | null;
  suffix?: string;
  fallbackText: string;
  className?: string;
}

export function AnimatedCounter({
  value,
  suffix = '',
  fallbackText,
  className = '',
}: AnimatedCounterProps) {
  const reducedMotion = useReducedMotionPreference();
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<number>(value ?? 0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (value === null) return;
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    const node = ref.current;
    if (!node || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        setHasAnimated(true);
        const start = performance.now();
        const duration = 900;

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(value * eased));
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, reducedMotion, hasAnimated]);

  if (value === null) {
    return <span className={className}>{fallbackText}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {displayValue}
      {suffix}
    </span>
  );
}
