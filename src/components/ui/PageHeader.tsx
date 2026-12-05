import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { RevealText } from '@/components/animations/RevealText';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle: string;
  theme?: 'obsidian' | 'ivory';
  breadcrumbLabel?: string;
  aside?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  italicWord,
  subtitle,
  theme = 'obsidian',
  breadcrumbLabel,
  aside,
}: PageHeaderProps) {
  const isObsidian = theme === 'obsidian';

  return (
    <section
      className={`relative pt-28 pb-16 md:pt-36 md:pb-24 border-b ${
        isObsidian
          ? 'surface-obsidian border-[var(--border-dark)]'
          : 'surface-ivory border-[var(--border-light)]'
      }`}
    >
      <div className="container-editorial">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider">
          <Link
            to="/"
            className={`transition-colors ${
              isObsidian ? 'text-[var(--text-light-muted)] hover:text-white' : 'text-[var(--text-dark-muted)] hover:text-black'
            }`}
          >
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
          <span className="text-[var(--brand-accent)]">{breadcrumbLabel || title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className={aside ? 'lg:col-span-8' : 'lg:col-span-10'}>
            <RevealText>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--brand-accent)] mb-4">
                {eyebrow}
              </p>
              <h1
                className="font-display font-extrabold tracking-tight"
                style={{ fontSize: 'var(--text-h1)' }}
              >
                {title}{' '}
                {italicWord && (
                  <span className="font-serif-accent font-normal text-[var(--brand-gold)]">
                    {italicWord}
                  </span>
                )}
              </h1>
              <p
                className={`mt-5 max-w-2xl leading-relaxed ${
                  isObsidian ? 'text-[var(--text-light-muted)]' : 'text-[var(--text-dark-muted)]'
                }`}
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
