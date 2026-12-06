import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { RevealText } from '@/components/animations/RevealText';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  theme?: 'paper' | 'stone';
  breadcrumbLabel?: string;
  aside?: ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  theme = 'stone',
  breadcrumbLabel,
  aside,
}: PageHeaderProps) {
  const isStone = theme === 'stone';

  return (
    <section
      className={`relative pt-36 pb-14 md:pt-40 md:pb-20 border-b border-[var(--border-light)] ${
        isStone ? 'surface-stone' : 'surface-paper'
      }`}
    >
      <div className="container-editorial">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs">
          <Link
            to="/"
            className="text-[var(--text-dark-muted)] hover:text-[var(--text-dark)] transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
          <span className="text-[var(--brand-accent)] font-medium">
            {breadcrumbLabel || title}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className={aside ? 'lg:col-span-8' : 'lg:col-span-10'}>
            <RevealText>
              <h1
                className="font-display font-extrabold tracking-tight text-[var(--text-dark)]"
                style={{ fontSize: 'var(--text-h1)' }}
              >
                {title}
              </h1>
              <p
                className="mt-4 max-w-2xl leading-relaxed text-[var(--text-dark-muted)]"
                style={{ fontSize: 'var(--text-body-lg)' }}
              >
                {subtitle}
              </p>
            </RevealText>
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
