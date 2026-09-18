import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import { NAV_ITEMS } from '@/data/site';
import { CATEGORIES } from '@/data/products';
import { PARTNERS } from '@/data/company';
import { telUrl, whatsappLinkProps } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';
import { ProductVisual } from '@/components/ProductCard/ProductVisual';
import { WhatsAppIcon } from '@/components/WhatsApp/WhatsAppIcon';

/**
 * Full-height mobile navigation sheet.
 *
 * Products expands in place rather than pushing the user to a second screen,
 * every target is at least 48px tall, and focus is trapped inside the sheet
 * while it is open. Escape closes it.
 */

const PREVIEW_SLUGS: Record<string, string> = { spices: 'turmeric', garments: 'sarees' };

const sheet = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, transition: { duration: 0.22, ease: [0.62, 0, 0.35, 1] as const } },
};

const list = {
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } },
};

const row = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const { pathname } = useLocation();
  const [productsOpen, setProductsOpen] = useState(pathname.startsWith('/products'));
  const sheetRef = useRef<HTMLDivElement>(null);

  /* Escape to close, and keep Tab inside the sheet. */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !sheetRef.current) return;

      const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      id="mobile-menu"
      ref={sheetRef}
      variants={sheet}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-canvas lg:hidden"
    >
      <div className="min-h-full px-6 pt-[calc(var(--nav-h)+1.5rem)] pb-12">
        <motion.nav aria-label="Mobile" variants={list} initial="hidden" animate="visible">
          <ul className="divide-y divide-ink/8 border-y border-ink/8">
            {NAV_ITEMS.map((navItem) =>
              navItem.children ? (
                <motion.li key={navItem.path} variants={row}>
                  <button
                    type="button"
                    onClick={() => setProductsOpen((open) => !open)}
                    aria-expanded={productsOpen}
                    aria-controls="mobile-products"
                    className="flex w-full items-center justify-between py-5 text-left font-display text-[1.6rem] text-ink"
                  >
                    {navItem.label}
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={cn(
                        'text-gold-600 transition-transform duration-400 ease-[var(--ease-brand)]',
                        productsOpen && 'rotate-180',
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {productsOpen && (
                      <motion.div
                        id="mobile-products"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-2 pb-5">
                          {CATEGORIES.map((category) => {
                            const preview = category.products.find(
                              (p) => p.slug === PREVIEW_SLUGS[category.slug],
                            );
                            return (
                              <Link
                                key={category.slug}
                                to={category.path}
                                onClick={onClose}
                                className="flex items-center gap-4 rounded-xl bg-canvas-soft p-3 transition-colors active:bg-canvas-deep"
                              >
                                <span className="h-14 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-ink/10">
                                  {preview && <ProductVisual product={preview} density="sm" sizes="56px" />}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block font-display text-[1.1rem] text-ink">
                                    {category.name}
                                  </span>
                                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-muted">
                                    {category.menuDescription}
                                  </span>
                                </span>
                                <ArrowRight size={17} className="shrink-0 text-gold-600" />
                              </Link>
                            );
                          })}

                          <Link
                            to="/products"
                            onClick={onClose}
                            className="flex items-center gap-2 px-3 py-3 text-[0.875rem] font-medium text-forest-700"
                          >
                            View all products
                            <ArrowRight size={15} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              ) : (
                <motion.li key={navItem.path} variants={row}>
                  <NavLink
                    to={navItem.path}
                    end={navItem.path === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'block py-5 font-display text-[1.6rem] transition-colors',
                        isActive ? 'text-forest-700' : 'text-ink',
                      )
                    }
                  >
                    {navItem.label}
                  </NavLink>
                </motion.li>
              ),
            )}
          </ul>

          {/* Contact actions */}
          <motion.div variants={row} className="mt-8 space-y-3">
            <a
              {...whatsappLinkProps()}
              className="flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#1FA855] text-[0.9375rem] font-medium text-white"
            >
              <WhatsAppIcon size={19} />
              WhatsApp Inquiry
            </a>

            {PARTNERS.map((partner) => (
              <a
                key={partner.phoneDigits}
                href={telUrl(partner.phoneDigits)}
                className="flex h-14 w-full items-center justify-between gap-3 rounded-full border border-forest-700/20 px-6 text-forest-800"
              >
                <span className="flex items-center gap-2.5 text-[0.875rem] font-medium">
                  <Phone size={16} className="text-gold-600" />
                  {partner.name}
                </span>
                <span className="text-[0.8125rem] text-ink-muted">{partner.phoneDisplay}</span>
              </a>
            ))}
          </motion.div>
        </motion.nav>
      </div>
    </motion.div>
  );
}
