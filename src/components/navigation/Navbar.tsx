import { Fragment, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PRIMARY_NAV, type NavItem } from '@/data/navigation';
import { RegistrationButton } from '@/components/ui/RegistrationButton';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.setTimeout(() => mobileCloseBtnRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isDropdownActive = (item: NavItem) =>
    item.children?.some((child) => location.pathname === child.to) ?? false;

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 inset-x-0 z-50 flex flex-col transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[var(--bg-white)] border-[var(--border-light-strong)]'
            : 'bg-[var(--bg-white)]/95 backdrop-blur-sm border-[var(--border-light)]'
        }`}
      >
      <div
        className="header-ticker-group w-full h-[34px] bg-[var(--bg-slate-footer)] text-[var(--text-footer)] border-b border-[var(--border-footer)] flex items-center overflow-hidden"
        role="region"
        aria-label="Summit Announcement Ticker"
      >
        <div className="w-max flex items-center animate-header-ticker">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              aria-hidden={idx > 0}
              className="inline-flex items-center gap-6 px-6 text-xs font-medium tracking-wide whitespace-nowrap"
            >
              <span>
                <span className="text-[var(--brand-accent)] font-bold mr-1.5">*</span>
                V-Launchpad 2027 Co-hosted by VIT-AP School of Business (VSB), Innovation, Incubation and Entrepreneurship Cell (IIEC), and V-TBIF
                <span className="text-[var(--brand-accent)] font-bold mx-2">*</span>
                VIT-AP UNIVERSITY
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="container-editorial h-[77px] flex items-center justify-between gap-2 2xl:gap-4">
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-0.5 2xl:gap-1 shrink-0">
          {PRIMARY_NAV.map((item) => {
            if (item.id === 'home') {
              return (
                <NavLink
                  key={item.id}
                  to={item.to || '/'}
                  aria-label="V-LaunchPad 2027 Home"
                  className="touch-target inline-flex items-center pr-2 2xl:pr-3 mr-1 rounded-md transition-opacity hover:opacity-85 shrink-0"
                >
                  <img
                    src="/assets/logos/vlaunchpad-nav-logo.png"
                    alt="V-LaunchPad 2027"
                    width={88}
                    height={45}
                    className="h-10 2xl:h-11 w-auto object-contain"
                  />
                </NavLink>
              );
            }
            if (!item.children) {
              return (
                <NavLink
                  key={item.id}
                  to={item.to || '/'}
                  className={({ isActive }) =>
                    `touch-target inline-flex items-center px-2.5 2xl:px-3.5 py-2.5 text-[14.5px] 2xl:text-[15.5px] font-medium rounded-md transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[var(--brand-accent)] bg-[var(--brand-accent-soft)] font-semibold'
                        : 'text-[var(--text-dark-muted)] hover:text-[var(--text-dark)] hover:bg-[var(--bg-stone)]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            const isOpen = openDropdown === item.id;
            const active = isDropdownActive(item);

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown((cur) => (cur === item.id ? null : cur))}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  aria-controls={`dropdown-${item.id}`}
                  onClick={() => setOpenDropdown((cur) => (cur === item.id ? null : item.id))}
                  className={`touch-target inline-flex items-center gap-1 2xl:gap-1.5 px-2.5 2xl:px-3.5 py-2.5 text-[14.5px] 2xl:text-[15.5px] font-medium rounded-md transition-colors whitespace-nowrap ${
                    active || isOpen
                      ? 'text-[var(--brand-accent)] bg-[var(--brand-accent-soft)] font-semibold'
                      : 'text-[var(--text-dark-muted)] hover:text-[var(--text-dark)] hover:bg-[var(--bg-stone)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 2xl:w-4 h-3.5 2xl:h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`dropdown-${item.id}`}
                    role="menu"
                    className="absolute left-0 top-full pt-2 w-72 z-50"
                  >
                    <div className="rounded-lg bg-[var(--bg-white)] border border-[var(--border-light-strong)] p-1.5">
                      {item.children.map((child, idx) => {
                        const prevGroup = idx > 0 ? item.children?.[idx - 1]?.group : undefined;
                        const showGroupHeading = Boolean(child.group && child.group !== prevGroup);

                        return (
                          <Fragment key={child.to}>
                            {showGroupHeading && (
                              <div
                                role="presentation"
                                className="mt-1.5 pt-2 border-t border-[var(--border-light)] px-3.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-dark-muted)]"
                              >
                                {child.group}
                              </div>
                            )}
                            <NavLink
                              to={child.to}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className={({ isActive }) =>
                                `block rounded-md px-3.5 py-2.5 transition-colors ${
                                  isActive
                                    ? 'bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]'
                                    : 'text-[var(--text-dark)] hover:bg-[var(--bg-stone)]'
                                }`
                              }
                            >
                              <div className="text-sm font-semibold">{child.label}</div>
                              {child.description && (
                                <div className="text-xs text-[var(--text-dark-muted)] mt-0.5">
                                  {child.description}
                                </div>
                              )}
                            </NavLink>
                          </Fragment>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center gap-3 2xl:gap-4 shrink-0">
          <a
            href="https://vitap.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="VIT-AP University Official Website"
            className="touch-target inline-flex items-center justify-center transition-opacity hover:opacity-85 shrink-0"
          >
            <img
              src="/assets/logos/vitap-nav-logo.png"
              alt="VIT-AP University"
              width={154}
              height={42}
              className="h-9 2xl:h-11 w-auto max-w-[140px] 2xl:max-w-[170px] object-contain"
            />
          </a>
          <RegistrationButton size="md" compact />
        </div>
        <NavLink
          to="/"
          aria-label="V-LaunchPad 2027 Home"
          className="xl:hidden touch-target inline-flex items-center shrink-0"
        >
          <img
            src="/assets/logos/vlaunchpad-nav-logo.png"
            alt="V-LaunchPad 2027"
            width={78}
            height={40}
            className="h-[38px] w-auto object-contain"
          />
        </NavLink>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          className="xl:hidden touch-target inline-flex items-center justify-center rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-paper)] text-[var(--text-dark)] hover:bg-[var(--bg-stone)] transition-colors"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[100] bg-[var(--bg-paper)] flex flex-col overflow-y-auto xl:hidden"
        >
          <div className="container-editorial h-[77px] flex items-center justify-between border-b border-[var(--border-light)]">
            <span className="text-sm font-bold text-[var(--brand-accent)]">
              V-LaunchPad 2027
            </span>
            <button
              ref={mobileCloseBtnRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="touch-target inline-flex items-center justify-center rounded-md border border-[var(--border-light-strong)] text-[var(--text-dark)] hover:bg-[var(--bg-stone)]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Primary Navigation" className="container-editorial flex-1 py-6 space-y-2">
            {PRIMARY_NAV.map((item) => {
              if (!item.children) {
                return (
                  <NavLink
                    key={item.id}
                    to={item.to || '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `touch-target flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-display font-bold transition-colors ${
                        isActive
                          ? 'bg-[var(--brand-accent-soft)] text-[var(--brand-accent)] border border-[var(--brand-accent)]/30'
                          : 'text-[var(--text-dark)] hover:bg-[var(--bg-stone)]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              const expanded = mobileExpanded === item.id;
              return (
                <div key={item.id} className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-white)]">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded((cur) => (cur === item.id ? null : item.id))}
                    className="touch-target w-full flex items-center justify-between px-4 py-3.5 text-base font-display font-bold text-[var(--text-dark)]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <div className="px-3 pb-3 space-y-1">
                      {item.children.map((child, idx) => {
                        const prevGroup = idx > 0 ? item.children?.[idx - 1]?.group : undefined;
                        const showGroupHeading = Boolean(child.group && child.group !== prevGroup);

                        return (
                          <Fragment key={child.to}>
                            {showGroupHeading && (
                              <div className="mt-2 pt-2 border-t border-[var(--border-light)] px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-dark-muted)]">
                                {child.group}
                              </div>
                            )}
                            <NavLink
                              to={child.to}
                              onClick={() => setMobileOpen(false)}
                              className={({ isActive }) =>
                                `touch-target block px-3 py-2.5 rounded-md text-sm font-medium ${
                                  isActive
                                    ? 'bg-[var(--brand-accent)] text-[var(--text-on-accent)]'
                                    : 'text-[var(--text-dark-muted)] hover:text-[var(--text-dark)] hover:bg-[var(--bg-stone)]'
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          </Fragment>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="container-editorial py-6 border-t border-[var(--border-light)]">
            <RegistrationButton size="lg" className="w-full" />
          </div>
        </div>
      )}
    </>
  );
}
