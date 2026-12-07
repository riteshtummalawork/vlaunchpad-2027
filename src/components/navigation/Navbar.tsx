import { useEffect, useRef, useState } from 'react';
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
        className={`fixed top-0 inset-x-0 z-50 flex flex-col bg-[var(--white)] border-b-2 border-[var(--ink)] ${
          scrolled ? 'is-scrolled' : ''
        }`}
      >
      <div
        className="w-full h-[34px] bg-[var(--deep)] text-[var(--text-footer)] flex items-center"
        role="region"
        aria-label="Summit announcement"
      >
        <p className="container-editorial truncate text-[13px] font-medium">
          V-LaunchPad 2027 is co-hosted by VIT-AP School of Business (VSB), Innovation, Incubation and
          Entrepreneurship Cell (IIEC), and V-TBIF, VIT-AP University.
        </p>
      </div>

      <div className="container-editorial h-[75px] flex items-center justify-between gap-2 2xl:gap-4">
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-0.5 2xl:gap-1 shrink-0">
          {PRIMARY_NAV.map((item) => {
            if (item.id === 'home') {
              return (
                <NavLink
                  key={item.id}
                  to={item.to || '/'}
                  aria-label="V-LaunchPad 2027 Home"
                  className="touch-target inline-flex items-center pr-3 2xl:pr-4 mr-2 border-r-2 border-[var(--ink)] shrink-0"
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
                    `touch-target inline-flex items-center px-2.5 2xl:px-3.5 py-2.5 text-[14.5px] 2xl:text-[15.5px] font-medium whitespace-nowrap border-b-[3px] ${
                      isActive
                        ? 'text-[var(--accent)] border-[var(--accent)] font-semibold'
                        : 'text-[var(--ink)] border-transparent hover:underline underline-offset-4'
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
                  className={`touch-target inline-flex items-center gap-1 2xl:gap-1.5 px-2.5 2xl:px-3.5 py-2.5 text-[14.5px] 2xl:text-[15.5px] font-medium whitespace-nowrap border-b-[3px] ${
                    active
                      ? 'text-[var(--accent)] border-[var(--accent)] font-semibold'
                      : isOpen
                        ? 'text-[var(--ink)] border-[var(--ink)]'
                        : 'text-[var(--ink)] border-transparent hover:underline underline-offset-4'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 2xl:w-4 h-3.5 2xl:h-4 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`dropdown-${item.id}`}
                    role="menu"
                    className="absolute left-0 top-full pt-[2px] w-72 z-50"
                  >
                    <div className="bg-[var(--white)] border-2 border-[var(--ink)] divide-y divide-[var(--ink)]">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className={({ isActive }) =>
                            `group block px-4 py-3 ${
                              isActive
                                ? 'text-[var(--accent)] border-l-[3px] border-l-[var(--accent)]'
                                : 'text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]'
                            }`
                          }
                        >
                          <div className="text-sm font-semibold">{child.label}</div>
                          {child.description && (
                            <div className="text-xs text-[var(--muted)] group-hover:text-[var(--paper)] mt-0.5">
                              {child.description}
                            </div>
                          )}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden xl:flex flex-1" aria-hidden="true" />
        <div className="hidden 2xl:flex items-center justify-center px-4 shrink-0">
          <a
            href="https://vitap.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="VIT-AP University Official Website"
            className="touch-target inline-flex items-center justify-center max-w-full"
          >
            <img
              src="/assets/logos/vitap-nav-logo.png"
              alt="VIT-AP University"
              width={154}
              height={42}
              className="h-9 2xl:h-11 w-full max-w-[140px] 2xl:max-w-[175px] object-contain"
            />
          </a>
        </div>

        <div className="hidden xl:block shrink-0">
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
          className="xl:hidden touch-target inline-flex items-center justify-center border-2 border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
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
          <div className="container-editorial h-[77px] flex items-center justify-between border-b-2 border-[var(--ink)]">
            <span className="font-display text-lg text-[var(--ink)]">
              V-LaunchPad 2027
            </span>
            <button
              ref={mobileCloseBtnRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="touch-target inline-flex items-center justify-center border-2 border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Primary Navigation" className="container-editorial flex-1 py-6">
            {PRIMARY_NAV.map((item) => {
              if (!item.children) {
                return (
                  <NavLink
                    key={item.id}
                    to={item.to || '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `touch-target flex items-center justify-between py-4 border-b border-[var(--ink)] font-display text-2xl ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              const expanded = mobileExpanded === item.id;
              return (
                <div key={item.id} className="border-b border-[var(--ink)]">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded((cur) => (cur === item.id ? null : item.id))}
                    className="touch-target w-full flex items-center justify-between py-4 font-display text-2xl text-[var(--ink)]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-5 h-5 ${expanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <div className="pb-3 pl-4 border-l-2 border-[var(--ink)] ml-1">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          onClick={() => setMobileOpen(false)}
                          className={({ isActive }) =>
                            `touch-target block py-2.5 text-base font-medium ${
                              isActive ? 'text-[var(--accent)] font-semibold' : 'text-[var(--ink)] hover:underline underline-offset-4'
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="container-editorial py-6">
            <RegistrationButton size="lg" className="w-full" />
          </div>
        </div>
      )}
    </>
  );
}
