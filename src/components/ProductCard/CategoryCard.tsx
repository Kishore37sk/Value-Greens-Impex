import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Category } from '@/data/products';
import { whatsappLinkProps } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/WhatsApp/WhatsAppIcon';
import { ProductVisual } from './ProductVisual';
import { ImageReveal } from '@/components/ScrollAnimations/Reveal';

/** Representative product used for each category's cover visual. */
const COVER_SLUGS: Record<string, string> = { spices: 'red-chilli', garments: 'sarees' };

/**
 * The large two-up category card used on the home page and the products
 * index. Whole card is a link; the inquiry button sits outside that link so
 * nested interactive elements never overlap.
 */
export function CategoryCard({ category, index }: { category: Category; index: number }) {
  const cover =
    category.products.find((p) => p.slug === COVER_SLUGS[category.slug]) ?? category.products[0];

  return (
    <article className="group relative flex flex-col">
      <ImageReveal className="relative aspect-4/3 w-full rounded-[3px]" delay={index * 0.08}>
        <div className="h-full w-full transition-transform duration-[1100ms] ease-[var(--ease-brand)] group-hover:scale-[1.05]">
          <ProductVisual
            product={cover}
            density="lg"
            sizes="(max-width: 768px) 92vw, 46vw"
          />
        </div>

        {/* Readability scrim, deepens on hover */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest-950/80 via-forest-950/10 to-transparent transition-opacity duration-700 group-hover:from-forest-950/90" />

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <span className="text-[0.6875rem] font-medium tracking-[0.2em] text-gold-400 uppercase">
            0{index + 1} — Product Line
          </span>
          <h3 className="mt-3 font-display text-[2rem] text-canvas sm:text-[2.5rem]">
            {category.name}
          </h3>
        </div>
      </ImageReveal>

      <div className="mt-6 flex flex-1 flex-col">
        <p className="max-w-lg text-[1rem] leading-relaxed text-ink-soft">
          {category.shortDescription}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to={category.path}
            className="group/link inline-flex items-center gap-2 text-[0.9375rem] font-medium text-forest-700 transition-colors duration-300 hover:text-gold-700"
          >
            <span className="vg-underline">View Details</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-300 ease-[var(--ease-brand)] group-hover/link:translate-x-1"
            />
          </Link>

          <a
            {...whatsappLinkProps()}
            className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink-muted transition-colors duration-300 hover:text-[#188F47]"
          >
            <WhatsAppIcon size={16} />
            <span className="vg-underline">Inquire</span>
          </a>
        </div>
      </div>
    </article>
  );
}
