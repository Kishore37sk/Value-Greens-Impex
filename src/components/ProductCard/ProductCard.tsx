import { motion } from 'framer-motion';
import type { Product } from '@/data/products';
import { whatsappLinkProps } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/WhatsApp/WhatsAppIcon';
import { ProductVisual } from './ProductVisual';

/**
 * Individual catalogue item. Used in the filterable grids on the Spices and
 * Garments pages.
 *
 * The layout animation is handled by framer-motion so filtering reflows
 * smoothly instead of snapping.
 */
export function ProductCard({ product, index }: { product: Product; index: number }) {
  const inquiry = `Value Greens Impex — enquiry about ${product.name}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: Math.min(index, 8) * 0.04 }}
      className="group relative flex flex-col overflow-hidden rounded-[3px] border border-ink/8 bg-surface transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-brand)] hover:-translate-y-1 hover:border-forest-700/25 hover:shadow-lift"
    >
      <div className="relative aspect-5/4 overflow-hidden">
        <div className="h-full w-full transition-transform duration-[1100ms] ease-[var(--ease-brand)] group-hover:scale-[1.07]">
          <ProductVisual
            product={product}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
          />
        </div>

        {/* Quick WhatsApp action, revealed on hover / focus */}
        <a
          {...whatsappLinkProps(inquiry)}
          aria-label={`Ask about ${product.name} on WhatsApp`}
          className="absolute top-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-surface/95 text-[#188F47] opacity-0 shadow-soft backdrop-blur-xs transition-all duration-400 ease-[var(--ease-brand)] group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          <WhatsAppIcon size={17} />
        </a>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[1.375rem] text-ink transition-colors duration-300 group-hover:text-forest-700">
          {product.name}
        </h3>
        {product.subtitle && (
          <p className="mt-1 text-[0.75rem] tracking-[0.06em] text-ink-muted italic">
            {product.subtitle}
          </p>
        )}

        <p className="mt-3.5 text-[0.9375rem] leading-relaxed text-ink-soft">{product.description}</p>

        <ul className="mt-5 space-y-1.5 border-t border-ink/8 pt-5">
          {product.notes.map((note) => (
            <li key={note} className="flex items-start gap-2.5 text-[0.8125rem] text-ink-muted">
              <span aria-hidden="true" className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-gold-500" />
              {note}
            </li>
          ))}
        </ul>

        <a
          {...whatsappLinkProps(inquiry)}
          className="mt-6 inline-flex items-center gap-2 self-start text-[0.875rem] font-medium text-forest-700 transition-colors duration-300 hover:text-[#188F47]"
        >
          <WhatsAppIcon size={15} />
          <span className="vg-underline">Request details</span>
        </a>
      </div>
    </motion.article>
  );
}
