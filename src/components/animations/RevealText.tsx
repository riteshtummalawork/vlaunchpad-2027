import { type ReactNode } from 'react';

interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

/** Static wrapper. Scroll reveals are banned by DESIGN.md §8; the props stay for API compatibility. */
export function RevealText({ children, className = '' }: RevealTextProps) {
  return <div className={className}>{children}</div>;
}
