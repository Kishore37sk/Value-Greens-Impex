import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/site';
import { whatsappLinkProps } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';
import { Container } from '@/components/ui/Container';
import { LogoLockup } from '@/components/ui/Logo';
import { WhatsAppIcon } from '@/components/WhatsApp/WhatsAppIcon';
import { ProductsMenu } from './ProductsMenu';
import { MobileMenu } from './MobileMenu';

/**
 * Sticky site header.
 *
 * Over a dark page hero it starts transparent with light type, then fades to
 * a solid warm surface once the user scrolls past the hero's top edge. Both
 * states are driven by a single boolean so there is no layout thrash.
 *
 * The Products item opens on hover for pointer users and on click/Enter for
 * everyone else. Escape closes it and returns focus to the trigger; moving
 * focus out of the menu closes it too.
 */

const HOVER_CLOSE_DELAY = 140;

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  /* ---- scrolled state ---------------------------------------------------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ---- close everything on navigation ------------------------------------ */
  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  /* ---- lock the page while the mobile sheet is open ---------------------- */
  useEffect(() => {
    if (!mobileOpen) return;
    const lenis = window.__lenis;
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  /* ---- hover intent ------------------------------------------------------ */
  const cancelClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), HOVER_CLOSE_DELAY);
  }, [cancelClose]);

  useEffect(() => () => cancelClose(), [cancelClose]);

  /* ---- keyboard ---------------------------------------------------------- */
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && menuOpen) {
      event.stopPropagation();
      setMenuOpen(false);
      triggerRef.current?.focus();
    }
    if (event.key === 'ArrowDown' && !menuOpen) {
      event.preventDefault();
      setMenuOpen(true);
      window.setTimeout(() => panelRef.current?.querySelector('a')?.focus(), 60);
    }
  };

  /* ---- close when focus leaves the menu region --------------------------- */
  const onBlurCapture = (event: React.FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (next && wrapperRef.current?.contains(next)) return;
    setMenuOpen(false);
  };

  const light = !scrolled && !mobileOpen;

  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-forest-700 px-5 py-2.5 text-sm text-canvas focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
      >
        Skip to content
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-brand)]',
          scrolled
            ? 'bg-canvas/92 shadow-nav backdrop-blur-md supports-[backdrop-filter]:bg-canvas/80'
            : 'bg-transparent',
        )}
      >
        <Container size="wide">
          <div className="flex h-[var(--nav-h)] items-center justify-between gap-6">
            <Link
              to="/"
              aria-label="Value Greens Impex — home"
              className="shrink-0 transition-opacity duration-300 hover:opacity-85"
            >
              <LogoLockup size={44} tone={light ? 'light' : 'dark'} priority />
            </Link>

            {/* -------- desktop navigation -------- */}
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-9">
                {NAV_ITEMS.map((navItem) =>
                  navItem.children ? (
                    <li
                      key={navItem.path}
                      ref={wrapperRef}
                      className="relative"
                      onMouseEnter={() => {
                        cancelClose();
                        setMenuOpen(true);
                      }}
                      onMouseLeave={scheduleClose}
                      onKeyDown={onKeyDown}
                      onBlurCapture={onBlurCapture}
                    >
                      <button
                        ref={triggerRef}
                        id="products-trigger"
                        type="button"
                        aria-expanded={menuOpen}
                        aria-haspopup="true"
                        aria-controls="products-menu"
                        onClick={() => setMenuOpen((open) => !open)}
                        data-active={pathname.startsWith('/products')}
                        className={cn(
                          'vg-underline flex items-center gap-1.5 py-2 text-[0.9375rem] transition-colors duration-300',
                          light ? 'text-canvas/85 hover:text-canvas' : 'text-ink-soft hover:text-forest-700',
                          pathname.startsWith('/products') && (light ? 'text-canvas' : 'text-forest-700'),
                        )}
                      >
                        {navItem.label}
                        <ChevronDown
                          size={15}
                          aria-hidden="true"
                          className={cn(
                            'transition-transform duration-300 ease-[var(--ease-brand)]',
                            menuOpen && 'rotate-180',
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {menuOpen && (
                          <ProductsMenu
                            ref={panelRef}
                            id="products-menu"
                            labelledBy="products-trigger"
                            onNavigate={() => setMenuOpen(false)}
                          />
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={navItem.path}>
                      <NavLink
                        to={navItem.path}
                        end={navItem.path === '/'}
                        className={({ isActive }) =>
                          cn(
                            'block py-2 text-[0.9375rem] transition-colors duration-300',
                            light ? 'text-canvas/85 hover:text-canvas' : 'text-ink-soft hover:text-forest-700',
                            isActive && (light ? 'text-canvas' : 'text-forest-700'),
                          )
                        }
                      >
                        {({ isActive }) => (
                          <span className="vg-underline" data-active={isActive}>
                            {navItem.label}
                          </span>
                        )}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            {/* -------- actions -------- */}
            <div className="flex items-center gap-3">
              <a
                {...whatsappLinkProps()}
                aria-label="Chat with Value Greens Impex on WhatsApp"
                className={cn(
                  'hidden items-center gap-2 rounded-full px-5 py-2.5 text-[0.8125rem] font-medium',
                  'transition-all duration-300 ease-[var(--ease-brand)] lg:inline-flex',
                  light
                    ? 'border border-canvas/25 text-canvas hover:border-canvas/60 hover:bg-canvas/10'
                    : 'bg-[#1FA855] text-white hover:bg-[#188F47] hover:shadow-[0_10px_24px_-12px_rgb(31_168_85/0.9)]',
                )}
              >
                <WhatsAppIcon size={15} />
                WhatsApp
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className={cn(
                  'inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden',
                  light
                    ? 'border-canvas/25 text-canvas hover:bg-canvas/10'
                    : 'border-ink/12 text-ink hover:bg-ink/5',
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileOpen ? 'close' : 'open'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex"
                  >
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
