import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function RevealText({ children, delay = 0, className = '', y = 20 }: RevealTextProps) {
  const reducedMotion = useReducedMotionPreference();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
