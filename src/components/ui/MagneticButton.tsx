import { type ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/** Static wrapper. Magnetic motion is banned by DESIGN.md §8; the props stay for API compatibility. */
export function MagneticButton({ children, className = '' }: MagneticButtonProps) {
  return <div className={`inline-block ${className}`}>{children}</div>;
}
