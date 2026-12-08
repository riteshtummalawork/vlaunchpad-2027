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

  const sizeClasses = size === 'sm' ? 'min-h-[44px] px-4 text-sm' : size === 'lg' ? 'px-7 text-base' : '';

  const variantClasses =
    variant === 'primary' ? 'btn-primary' : variant === 'outline-dark' ? 'btn-ghost' : 'btn-light';

  const sharedClass = `btn ${variantClasses} ${sizeClasses} whitespace-nowrap ${className}`;
  const wrapperWidth = className.includes('sm:w-auto') ? 'w-full sm:w-auto' : className.includes('w-full') ? 'w-full' : '';

  if (!forcePageLink && isOpen && safeUrl) {
    return (
      <MagneticButton className={wrapperWidth}>
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={sharedClass}
        >
          <span>{label}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </MagneticButton>
    );
  }

  return (
    <MagneticButton className={wrapperWidth}>
      <Link to="/register" className={sharedClass}>
        {label}
      </Link>
    </MagneticButton>
  );
}
