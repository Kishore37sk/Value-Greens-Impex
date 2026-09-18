import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProductVisual } from '@/components/ProductCard/ProductVisual';
import { LogoMark } from '@/components/ui/Logo';
import { SPICES, GARMENTS } from '@/data/products';

/**
 * The hero's visual anchor.
 *
 * A specimen card on the logo's own cream, labelled and with the mark at the
 * top — it previews both product lines and reads as a deliberate reference
 * board rather than a loose grid of pictures.
 *
 * The tiles are library photography illustrating each category, not shots of
 * the company's own stock, so the caption says so. Swap `image` on any product
 * in src/data/products.ts and your own photography flows straight in.
 */

const TILES = [
  { product: SPICES.products.find((p) => p.slug === 'turmeric')!, line: 'Spices', to: SPICES.path },
  { product: SPICES.products.find((p) => p.slug === 'red-chilli')!, line: 'Spices', to: SPICES.path },
  {
    product: GARMENTS.products.find((p) => p.slug === 'sarees')!,
    line: 'Garments',
    to: GARMENTS.path,
  },
  {
    product: GARMENTS.products.find((p) => p.slug === 't-shirts')!,
    line: 'Garments',
    to: GARMENTS.path,
  },
];

export function SpecimenCard() {
  return (
    <div className="relative rounded-[3px] bg-surface p-6 shadow-[0_50px_100px_-40px_rgb(4_19_10/0.95)] ring-1 ring-ink/8 sm:p-7">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-5">
        <div className="flex items-center gap-3.5">
          <LogoMark size={46} />
          <div>
            <p className="font-display text-[1.0625rem] leading-none text-forest-800">
              Value Greens <span className="text-gold-600">Impex</span>
            </p>
            <p className="mt-1.5 text-[0.5625rem] font-medium tracking-[0.2em] text-ink-muted uppercase">
              Material Reference
            </p>
          </div>
        </div>

        <span className="shrink-0 font-display text-[0.8125rem] text-ink-muted">02 / Lines</span>
      </div>

      {/* Swatches */}
      <div className="mt-5 grid grid-cols-2 gap-4">
        {TILES.map(({ product, line, to }) => (
          <Link
            key={product.slug}
            to={to}
            className="group/tile block"
            tabIndex={-1}
            aria-hidden="true"
          >
            <span className="relative block aspect-square overflow-hidden rounded-[2px] ring-1 ring-ink/10">
              <span className="block h-full w-full transition-transform duration-[900ms] ease-[var(--ease-brand)] group-hover/tile:scale-[1.07]">
                <ProductVisual product={product} density="md" sizes="200px" priority />
              </span>
            </span>

            <span className="mt-2.5 flex items-baseline justify-between gap-2">
              <span className="truncate text-[0.8125rem] font-medium text-ink">{product.name}</span>
              <span className="shrink-0 text-[0.5625rem] tracking-[0.16em] text-ink-muted uppercase">
                {line}
              </span>
            </span>
          </Link>
        ))}
      </div>

      {/* Footer note */}
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink/10 pt-5">
        <p className="text-[0.6875rem] leading-relaxed text-ink-muted">
          Illustrative photography of the
          <br />
          categories we source.
        </p>

        <Link
          to="/products"
          className="group/all inline-flex shrink-0 items-center gap-1.5 text-[0.75rem] font-medium text-forest-700 transition-colors duration-300 hover:text-gold-700"
        >
          All products
          <ArrowUpRight
            size={13}
            className="transition-transform duration-300 ease-[var(--ease-brand)] group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
          />
        </Link>
      </div>
    </div>
  );
}
