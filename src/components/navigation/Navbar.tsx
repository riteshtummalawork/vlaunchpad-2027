import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PRIMARY_NAV, type NavItem } from '@/data/navigation';
import { RegistrationButton } from '@/components/ui/RegistrationButton';
import { useDemoAuth } from '@/contexts/DemoAuthContext';

// DESIGN.md §8: site ease, dropdowns/drawer/accordion ≤ 250ms.
const EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];
const HIGHLIGHT_SPRING = { type: 'spring', stiffness: 520, damping: 44, mass: 0.7 } as const;

const dropdownPanel: Variants = {
  hidden: { opacity: 0, y: -6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: EASE, staggerChildren: 0.03, delayChildren: 0.02 } },
  exit: { opacity: 0, y: -4, transition: { duration: 0.12, ease: 'easeIn' } },
};

const dropdownItem: Variants = {
  hidden: { opacity: 0, y: -4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE } },
};

const drawerList: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035, delayChildren: 0.08 } },
};

const drawerItem: Variants = {
  hidden: { opacity: 0, x: 14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: EASE } },
};

export function Navbar() {
  const { account } = useDemoAuth();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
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
    setHovered(null);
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

  const isItemActive = (item: NavItem) =>
    item.children ? isDropdownActive(item) : location.pathname === item.to;

  const linkBase =
    'relative touch-target inline-flex items-center px-3 py-2.5 text-[15px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap';

  // A stone pill follows the pointer between items and a 2px crimson line marks
  // the current section; both glide between items (shared layoutId).
  const renderHighlights = (item: NavItem, active: boolean) => (
    <>
      {hovered === item.id && (
        <motion.span
          layoutId="nav-hover-pill"
          aria-hidden="true"
          className="absolute inset-0 rounded-md bg-[var(--stone)]"
          transition={HIGHLIGHT_SPRING}
        />
      )}
      {active && (
        <motion.span
          layoutId="nav-active-line"
          aria-hidden="true"
          className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-[var(--brand-accent)]"
          transition={HIGHLIGHT_SPRING}
        />
      )}
    </>
  );

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 inset-x-0 z-50 flex flex-col bg-[var(--paper)] border-b transition-colors duration-200 ${
          scrolled ? 'border-[var(--rule-strong)]' : 'border-[var(--rule)]'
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
                VIT-AP University
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* DESIGN.md §5.1 (pass 6): the bar runs the full screen width, 40px from each edge on desktop. */}
      <div className="w-full px-[var(--gutter)] xl:px-10 h-[77px] flex items-center justify-between gap-2">
        <NavLink
          to="/"
          aria-label="V-LaunchPad 2027 Home"
          className="hidden xl:inline-flex touch-target items-center rounded-md transition-opacity hover:opacity-85 shrink-0"
        >
          <img
            src="/assets/logos/vlaunchpad-nav-logo.png"
            alt="V-LaunchPad 2027"
            width={88}
            height={45}
            className="h-10 w-auto object-contain"
          />
        </NavLink>
        {/* DESIGN.md §5.1 (pass 4): five items run edge to edge between the two logos (justify-between). */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex flex-1 items-center justify-between px-10"
          onMouseLeave={() => setHovered(null)}
        >
          {PRIMARY_NAV.map((item) => {
            if (item.id === 'home') return null;
            const active = isItemActive(item);

            if (!item.children) {
              return (
                <NavLink
                  key={item.id}
                  to={item.to || '/'}
                  onMouseEnter={() => setHovered(item.id)}
                  onFocus={() => setHovered(item.id)}
                  onBlur={() => setHovered(null)}
                  className={`${linkBase} ${
                    active
                      ? 'text-[var(--brand-accent)] font-semibold'
                      : 'text-[var(--text-dark-muted)] hover:text-[var(--text-dark)]'
                  }`}
                >
                  {renderHighlights(item, active)}
                  <span className="relative">{item.label}</span>
                </NavLink>
              );
            }

            const isOpen = openDropdown === item.id;

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => {
                  setHovered(item.id);
                  setOpenDropdown(item.id);
                }}
                onMouseLeave={() => setOpenDropdown((cur) => (cur === item.id ? null : cur))}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  aria-controls={`dropdown-${item.id}`}
                  onClick={() => setOpenDropdown((cur) => (cur === item.id ? null : item.id))}
                  onFocus={() => setHovered(item.id)}
                  className={`${linkBase} gap-1 ${
                    active || isOpen
                      ? 'text-[var(--brand-accent)] font-semibold'
                      : 'text-[var(--text-dark-muted)] hover:text-[var(--text-dark)]'
                  }`}
                >
                  {renderHighlights(item, active)}
                  <span className="relative">{item.label}</span>
                  <motion.span
                    className="relative inline-flex"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`dropdown-${item.id}`}
                      role="menu"
                      className="absolute left-0 top-full pt-2 w-72 z-50"
                      variants={dropdownPanel}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      {/* DESIGN.md §1: a dropdown may carry one soft shadow. */}
                      <div className="rounded-lg bg-[var(--bg-white)] border border-[var(--border-light-strong)] p-1.5 shadow-[0_12px_32px_-20px_rgba(20,22,26,0.35)]">
                        {item.children.map((child) => (
                          <motion.div key={child.to} variants={dropdownItem}>
                            <NavLink
                              to={child.to}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className={({ isActive }) =>
                                `group relative block rounded-md pl-3.5 pr-3 py-2.5 transition-colors duration-150 ${
                                  isActive
                                    ? 'bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]'
                                    : 'text-[var(--text-dark)] hover:bg-[var(--bg-stone)]'
                                }`
                              }
                            >
                              {({ isActive }) => (
                                <>
                                  <span
                                    aria-hidden="true"
                                    className={`absolute left-0 top-2.5 bottom-2.5 w-[2px] rounded-full bg-[var(--ink)] transition-transform duration-150 motion-reduce:transition-none ${
                                      isActive ? 'scale-y-0' : 'scale-y-0 group-hover:scale-y-100'
                                    }`}
                                  />
                                  <div className="text-sm font-semibold transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none">
                                    {child.label}
                                  </div>
                                  {child.description && (
                                    <div className="text-xs text-[var(--text-dark-muted)] mt-0.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none">
                                      {child.description}
                                    </div>
                                  )}
                                </>
                              )}
                            </NavLink>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center gap-8 shrink-0">
          <a
            href="https://vitap.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="VIT-AP University Official Website"
            className="touch-target inline-flex items-center justify-center shrink-0 transition-opacity hover:opacity-85"
          >
            <img
              src="/assets/logos/vitap-nav-logo.png"
              alt="VIT-AP University"
              width={154}
              height={42}
              className="h-8 w-auto object-contain"
            />
          </a>
          {/* The university and the action read as two things (pass 6). */}
          <span aria-hidden="true" className="h-8 w-px bg-[var(--rule-strong)]" />
          <NavLink
            to={account ? '/dashboard' : '/sign-in'}
            className="touch-target inline-flex items-center text-[15px] font-medium text-[var(--ink)] hover:underline underline-offset-4"
          >
            {account ? 'Dashboard' : 'Sign in'}
          </NavLink>
          <RegistrationButton size="sm" compact />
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
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          className="xl:hidden touch-target inline-flex items-center justify-center rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-paper)] text-[var(--text-dark)] hover:bg-[var(--bg-stone)] transition-colors"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </motion.button>
      </div>
      </header>

      <AnimatePresence>
      {mobileOpen && (
        <motion.div
          key="mobile-navigation-drawer"
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[100] bg-[var(--bg-paper)] flex flex-col overflow-y-auto xl:hidden"
          initial={{ x: '100%' }}
          animate={{ x: 0, transition: { duration: 0.25, ease: EASE } }}
          exit={{ x: '100%', transition: { duration: 0.2, ease: [0.7, 0, 0.84, 0] } }}
        >
          <div className="container-editorial h-[77px] flex items-center justify-between border-b border-[var(--border-light)]">
            <span className="text-sm font-bold text-[var(--brand-accent)]">
              V-LaunchPad 2027
            </span>
            <motion.button
              ref={mobileCloseBtnRef}
              type="button"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1, transition: { delay: 0.1, duration: 0.2, ease: EASE } }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="touch-target inline-flex items-center justify-center rounded-md border border-[var(--border-light-strong)] text-[var(--text-dark)] hover:bg-[var(--bg-stone)]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </motion.button>
          </div>

          <motion.nav
            aria-label="Mobile Primary Navigation"
            className="container-editorial flex-1 py-6 space-y-2"
            variants={drawerList}
            initial="hidden"
            animate="visible"
          >
            {PRIMARY_NAV.map((item) => {
              if (!item.children) {
                return (
                  <motion.div key={item.id} variants={drawerItem}>
                  <NavLink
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
                  </motion.div>
                );
              }

              const expanded = mobileExpanded === item.id;
              return (
                <motion.div
                  key={item.id}
                  variants={drawerItem}
                  className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-white)] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`mobile-group-${item.id}`}
                    onClick={() => setMobileExpanded((cur) => (cur === item.id ? null : item.id))}
                    className="touch-target w-full flex items-center justify-between px-4 py-3.5 text-base font-display font-bold text-[var(--text-dark)]"
                  >
                    <span>{item.label}</span>
                    <motion.span
                      className="inline-flex"
                      animate={{ rotate: expanded ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: EASE }}
                    >
                      <ChevronDown className="w-5 h-5" aria-hidden="true" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      key="content"
                      id={`mobile-group-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                    >
                    <div className="px-3 pb-3 space-y-1">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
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
                      ))}
                    </div>
                    </motion.div>
                  )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.nav>

          <div className="container-editorial py-6 border-t border-[var(--border-light)] flex flex-col gap-3">
            <NavLink
              to={account ? '/dashboard' : '/sign-in'}
              onClick={() => setMobileOpen(false)}
              className="btn btn-ghost w-full"
            >
              {account ? 'Dashboard' : 'Sign in'}
            </NavLink>
            <RegistrationButton size="lg" className="w-full" />
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
