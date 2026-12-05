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
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 h-[64px] flex items-center transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#08090C]/98 backdrop-blur-md border-[var(--border-dark-strong)] shadow-2xl'
          : 'bg-[#08090C]/95 backdrop-blur-sm border-[var(--border-dark)]'
      }`}
    >
      <div className="container-editorial flex items-center justify-between gap-4">
        {/* Desktop Navigation Only */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1"
        >
          {PRIMARY_NAV.map((item) => {
            if (!item.children) {
              return (
                <NavLink
                  key={item.id}
                  to={item.to || '/'}
                  className={({ isActive }) =>
                    `touch-target inline-flex items-center px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-white bg-[var(--brand-accent)]'
                        : 'text-[var(--text-light-muted)] hover:text-white hover:bg-white/5'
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
                  className={`touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                    active || isOpen
                      ? 'text-white bg-[var(--brand-accent)]'
                      : 'text-[var(--text-light-muted)] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`dropdown-${item.id}`}
                    role="menu"
                    className="absolute left-0 top-full pt-2 w-72 z-50"
                  >
                    <div className="bg-[#101218] border border-[var(--border-dark-strong)] p-2 shadow-2xl">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className={({ isActive }) =>
                            `block px-3.5 py-2.5 transition-colors ${
                              isActive
                                ? 'bg-[var(--brand-accent-soft)] text-white'
                                : 'text-[var(--text-light)] hover:bg-white/5'
                            }`
                          }
                        >
                          <div className="text-sm font-semibold">{child.label}</div>
                          {child.description && (
                            <div className="text-xs text-[var(--text-light-muted)] mt-0.5">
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

        {/* Desktop Opening Soon CTA + Mobile Menu Trigger */}
        <div className="hidden xl:block shrink-0">
          <RegistrationButton size="sm" compact />
        </div>
        <span className="xl:hidden font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-light-muted)]">
          Navigation
        </span>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          className="xl:hidden touch-target inline-flex items-center justify-center border border-[var(--border-dark-strong)] bg-white/5 text-white hover:bg-white/10 transition-colors"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Full-Screen Accessible Mobile Navigation */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[100] bg-[#08090C] flex flex-col overflow-y-auto xl:hidden"
        >
          <div className="container-editorial h-[64px] flex items-center justify-between border-b border-[var(--border-dark)]">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
              Menu · V-LaunchPad 2027
            </span>
            <button
              ref={mobileCloseBtnRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="touch-target inline-flex items-center justify-center border border-[var(--border-dark-strong)] text-white hover:bg-white/10"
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
                      `touch-target flex items-center justify-between px-4 py-3.5 text-lg font-display font-bold transition-colors ${
                        isActive
                          ? 'bg-[var(--brand-accent-soft)] text-white border border-[var(--brand-accent)]/40'
                          : 'text-[var(--text-light)] hover:bg-white/5'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              const expanded = mobileExpanded === item.id;
              return (
                <div key={item.id} className="border border-[var(--border-dark)] bg-white/[0.02]">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded((cur) => (cur === item.id ? null : item.id))}
                    className="touch-target w-full flex items-center justify-between px-4 py-3.5 text-lg font-display font-bold text-white"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <div className="px-3 pb-3 space-y-1">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          onClick={() => setMobileOpen(false)}
                          className={({ isActive }) =>
                            `touch-target block px-3 py-2.5 text-sm font-medium ${
                              isActive
                                ? 'bg-[var(--brand-accent)] text-white'
                                : 'text-[var(--text-light-muted)] hover:text-white hover:bg-white/5'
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

          <div className="container-editorial py-6 border-t border-[var(--border-dark)]">
            <RegistrationButton size="lg" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
