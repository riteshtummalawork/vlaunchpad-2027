import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * DESIGN.md §5.10: one character that rolls to its new value when it changes.
 * The old value slides up and out while the new one slides in from below.
 * Reduced motion shows the plain character.
 */
export function FlipDigit({ value }: { value: string }) {
  const reduce = useReducedMotion();

  if (reduce) return <span className="inline-block">{value}</span>;

  return (
    <span className="relative inline-block overflow-hidden align-bottom" style={{ height: '1em', lineHeight: 1 }}>
      {/* Invisible copy keeps the slot's width steady. */}
      <span className="invisible">{value}</span>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={value}
          className="absolute inset-0 text-center"
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** A number split into rolling digits, so only the digits that change move. */
export function FlipNumber({ value }: { value: string }) {
  return (
    <span className="inline-flex" aria-hidden="true">
      {value.split('').map((ch, i) => (
        <FlipDigit key={`${value.length}-${i}`} value={ch} />
      ))}
    </span>
  );
}
