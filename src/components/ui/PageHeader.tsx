import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  theme?: 'paper' | 'stone';
  breadcrumbLabel?: string;
  aside?: ReactNode;
}

/**
 * DESIGN.md §5.12: inner-page header. Flush band under the fixed nav, a quiet breadcrumb,
 * the title at --text-h1 (36–56px, 600) and a subtitle of at most ~60 characters per line.
 */
export function PageHeader({ title, subtitle, theme = 'stone', breadcrumbLabel, aside }: PageHeaderProps) {
  const isStone = theme === 'stone';

  return (
    <section
      className={`pt-[calc(var(--nav-height)+40px)] pb-[var(--section-y)] border-b border-[var(--rule)] ${
        isStone ? 'bg-[var(--stone)]' : 'bg-[var(--paper)]'
      }`}
    >
      <div className="container-editorial">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-[length:var(--text-caption)]">
          <Link to="/" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[var(--muted)]" aria-hidden="true" />
          <span className="text-[var(--ink)] font-medium" aria-current="page">
            {breadcrumbLabel || title}
          </span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className={aside ? 'lg:col-span-8' : 'lg:col-span-10'}>
            <h1
              className="font-semibold tracking-[-0.03em] leading-[1.05] text-[var(--ink)] text-balance"
              style={{ fontSize: 'var(--text-h1)' }}
            >
              {title}
            </h1>
            {subtitle && <p className="mt-4 max-w-[60ch] lead text-[var(--muted)]">{subtitle}</p>}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
