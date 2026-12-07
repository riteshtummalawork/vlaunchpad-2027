import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LINKS_CONFIG } from '@/data/links';
import { getSafeExternalUrl } from '@/utils/safeUrl';
import { MagneticButton } from './MagneticButton';

interface RegistrationButtonProps {
  variant?: 'primary' | 'secondary' | 'outline-dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  forcePageLink?: boolean;
  compact?: boolean;
}

export function RegistrationButton({
  variant = 'primary',
  size = 'md',
  className = '',
  forcePageLink = false,
  compact = false,
}: RegistrationButtonProps) {
  const { isOpen, url, ctaLabel, closedLabel } = LINKS_CONFIG.registration;
  const safeUrl = getSafeExternalUrl(url);
  const label = isOpen ? ctaLabel : compact ? 'Opening Soon' : closedLabel;

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2.5 text-sm'
      : size === 'lg'
        ? 'px-7 py-4 text-base'
        : 'px-5 py-3 text-sm';

  const variantClasses =
    variant === 'primary'
      ? 'bg-[var(--brand-accent)] text-[var(--text-on-accent)] hover:bg-[var(--brand-accent-hover)] border border-transparent'
      : variant === 'outline-dark'
        ? 'bg-transparent text-[var(--text-dark)] border border-[var(--border-light-strong)] hover:border-[var(--text-dark)]'
        : 'bg-[var(--bg-white)] text-[var(--text-dark)] border border-[var(--border-light-strong)] hover:bg-[var(--bg-stone)]';

  const isFullWidth = className.includes('w-full');
  const sharedClass = `touch-target inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-tight whitespace-nowrap transition-colors duration-200 ${sizeClasses} ${variantClasses} ${className}`;

  if (!forcePageLink && isOpen && safeUrl) {
    return (
      <MagneticButton className={isFullWidth ? 'w-full' : ''}>
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={sharedClass}
        >
          <span>{label}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </MagneticButton>
    );
  }

  return (
    <MagneticButton className={isFullWidth ? 'w-full' : ''}>
      <Link to="/register" className={sharedClass}>
        <span>{label}</span>
        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </Link>
    </MagneticButton>
  );
}
