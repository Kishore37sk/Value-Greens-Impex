import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '@/data/products';
import { COMPANY } from '@/data/company';
import { ProductVisual } from '@/components/ProductCard/ProductVisual';
import { LogoMark } from '@/components/ui/Logo';
import { cn } from '@/lib/cn';

/**
 * The Products mega-menu panel.
 *
 * Each category gets a real texture thumbnail, its name and a one-line
 * description. The left rail carries the company logo, as specified in the
 * brief, so the submenu is branded rather than a bare list.
 *
 * Keyboard handling lives in Navbar — this component only renders and
 * forwards a ref so focus can be moved into it.
 */

/** Thumbnail stand-ins: one representative product per category. */
const PREVIEW_SLUGS: Record<string, string> = {
  spices: 'turmeric',
  garments: 'sarees',
};

const panel = {
  hidden: { opacity: 0, y: -10, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const, staggerChildren: 0.06, delayChildren: 0.05 },
  },
  exit: { opacity: 0, y: -8, scale: 0.99, transition: { duration: 0.18, ease: [0.62, 0, 0.35, 1] as const } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};

type Props = {
  onNavigate: () => void;
  id: string;
  labelledBy: string;
};

export const ProductsMenu = forwardRef<HTMLDivElement, Props>(function ProductsMenu(
  { onNavigate, id, labelledBy },
  ref,
) {
  return (
    <motion.div
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      variants={panel}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute top-full left-1/2 z-50 w-[min(52rem,calc(100vw-3rem))] -translate-x-1/2 pt-4"
    >
      <div className="overflow-hidden rounded-2xl border border-ink/8 bg-surface shadow-[0_2px_4px_rgb(11_42_22/0.06),0_32px_64px_-24px_rgb(11_42_22/0.32)]">
        <div className="grid grid-cols-1 md:grid-cols-[15rem_1fr]">
          {/* Branded rail — carries the official logo */}
          <motion.div
            variants={item}
            className="relative hidden flex-col justify-between gap-6 bg-linear-to-br from-forest-900 to-forest-700 p-7 md:flex"
          >
            <div>
              <LogoMark size={64} plate />
              <p className="mt-5 font-display text-[1.35rem] leading-tight text-canvas">
                Two lines.
                <br />
                <span className="text-gold-400 italic">One partner.</span>
              </p>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-canvas/60">
                {COMPANY.tagline}
              </p>
            </div>

            <Link
              to="/products"
              onClick={onNavigate}
              className="group/all inline-flex items-center gap-2 text-[0.8125rem] font-medium text-gold-400 transition-colors duration-300 hover:text-gold-200"
            >
              View all products
              <ArrowRight
                size={15}
                className="transition-transform duration-300 ease-[var(--ease-brand)] group-hover/all:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* Category list */}
          <div className="p-3 sm:p-4">
            {CATEGORIES.map((category) => {
              const preview = category.products.find((p) => p.slug === PREVIEW_SLUGS[category.slug]);
              return (
                <motion.div variants={item} key={category.slug}>
                  <Link
                    to={category.path}
                    onClick={onNavigate}
                    className={cn(
                      'group/cat flex items-center gap-5 rounded-xl p-4 transition-colors duration-300',
                      'hover:bg-canvas-soft focus-visible:bg-canvas-soft',
                    )}
                  >
                    <span className="relative h-18 w-18 shrink-0 overflow-hidden rounded-lg ring-1 ring-ink/10">
                      {preview && (
                        <span className="block h-full w-full transition-transform duration-[900ms] ease-[var(--ease-brand)] group-hover/cat:scale-110">
                          <ProductVisual product={preview} density="sm" sizes="72px" />
                        </span>
                      )}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="font-display text-[1.25rem] text-ink transition-colors duration-300 group-hover/cat:text-forest-700">
                          {category.name}
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="text-gold-600 opacity-0 transition-all duration-300 ease-[var(--ease-brand)] group-hover/cat:translate-x-0.5 group-hover/cat:opacity-100"
                        />
                      </span>
                      <span className="mt-1 block text-[0.8125rem] leading-relaxed text-ink-muted">
                        {category.menuDescription}
                      </span>
                      <span className="mt-2 block text-[0.6875rem] font-medium tracking-[0.14em] text-gold-700 uppercase">
                        {category.products.length} products
                      </span>
                    </span>
                  </Link>
                </motion.div>
              );
            })}

            {/* Mobile-width fallback for the rail link */}
            <motion.div variants={item} className="md:hidden">
              <Link
                to="/products"
                onClick={onNavigate}
                className="mt-1 flex items-center gap-2 rounded-xl px-4 py-3 text-[0.8125rem] font-medium text-forest-700 transition-colors hover:bg-canvas-soft"
              >
                View all products
                <ArrowRight size={15} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});
