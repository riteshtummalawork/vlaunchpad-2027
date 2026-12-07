interface AnimatedCounterProps {
  value: number | null;
  suffix?: string;
  fallbackText: string;
  className?: string;
}

/** Static figure. Count-up motion is removed by DESIGN.md §8; the name and props stay for compatibility. */
export function AnimatedCounter({ value, suffix = '', fallbackText, className = '' }: AnimatedCounterProps) {
  return (
    <span className={`tabular ${className}`}>
      {value === null ? fallbackText : `${value}${suffix}`}
    </span>
  );
}
