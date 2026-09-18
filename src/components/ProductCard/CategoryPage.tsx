import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageHero } from '@/components/Hero/PageHero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ScrollAnimations/Reveal';
import { ProductCard } from '@/components/ProductCard/ProductCard';
import { CallToAction } from '@/components/layout/CallToAction';
import { WhatsAppIcon } from '@/components/WhatsApp/WhatsAppIcon';
import { Seo, breadcrumbLd } from '@/components/seo/Seo';
import { whatsappLinkProps } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';
import type { Category } from '@/data/products';

/**
 * Shared layout for the Spices and Garments pages. Both have the same
 * structure — hero, introduction, filterable product grid, sourcing approach,
 * closing CTA — so the difference is entirely in the data.
 */

type Props = {
  category: Category;
  seo: { title: string; description: string };
  /** Copy for the sourcing/quality block. */
  approachHeading: { eyebrow: string; title: string; accent: string; lead: string };
};

export function CategoryPage({ category, seo, approachHeading }: Props) {
  const [filter, setFilter] = useState('all');

  const visible = useMemo(
    () => (filter === 'all' ? category.products : category.products.filter((p) => p.group === filter)),
    [category.products, filter],
  );

  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${category.name} — Value Greens Impex`,
    itemListElement: category.products.map((product, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: product.name,
      description: product.description,
    })),
  };

  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={category.path}
        jsonLd={[
          itemListLd,
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
            { name: category.name, path: category.path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={`${category.name} Export`}
        title={category.heroTitle}
        accent={category.slug === 'spices' ? 'Global Buyers' : 'from India'}
        lead={category.heroLead}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products' },
          { label: category.name },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#catalogue" size="lg" variant="cream">
            View the range
          </Button>
          <Button
            {...whatsappLinkProps(`Value Greens Impex — ${category.name} enquiry`)}
            size="lg"
            variant="whatsapp"
            icon={<WhatsAppIcon size={18} />}
          >
            WhatsApp Inquiry
          </Button>
        </div>
      </PageHero>

      {/* ------------------------------ intro ------------------------------ */}
      <Section tone="canvas" space="md">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionHeading
              eyebrow="Introduction"
              title={
                category.slug === 'spices'
                  ? 'Sourced from the regions that grow them'
                  : 'Matched to the cluster that makes them'
              }
              accent={category.slug === 'spices' ? 'grow them' : 'makes them'}
            />

            <Reveal variant="up" delay={0.1} className="space-y-5 text-[1.0625rem] leading-relaxed text-ink-soft">
              {category.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---------------------------- catalogue ---------------------------- */}
      <Section id="catalogue" tone="soft" space="md">
        <Container size="wide">
          <SectionHeading
            eyebrow="Product Categories"
            title={`The ${category.name.toLowerCase()} we source`}
            lead="Proposed catalogue. Availability, grade and packing are always confirmed per enquiry."
          />

          {/* Filters */}
          <Reveal variant="fade" delay={0.1} className="mt-10">
            <div
              role="tablist"
              aria-label={`Filter ${category.name.toLowerCase()}`}
              className="flex flex-wrap gap-2"
            >
              {category.groups.map((group) => {
                const active = filter === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(group.id)}
                    className={cn(
                      'h-10 rounded-full border px-5 text-[0.8125rem] font-medium transition-all duration-300 ease-[var(--ease-brand)]',
                      active
                        ? 'border-forest-700 bg-forest-700 text-canvas'
                        : 'border-ink/12 bg-transparent text-ink-soft hover:border-forest-700/45 hover:text-forest-700',
                    )}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Grid */}
          <motion.div
            layout
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((product, index) => (
                <ProductCard key={product.slug} product={product} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal variant="fade" delay={0.1}>
            <p className="mt-10 max-w-2xl text-[0.875rem] leading-relaxed text-ink-muted">
              Looking for something not listed here? Send us the specification — if it falls within{' '}
              {category.name.toLowerCase()}, we will tell you honestly whether we can source it.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* ---------------------------- approach ----------------------------- */}
      <Section tone="canvas" space="md">
        <Container size="wide">
          <SectionHeading
            eyebrow={approachHeading.eyebrow}
            title={approachHeading.title}
            accent={approachHeading.accent}
            lead={approachHeading.lead}
          />

          <Reveal stagger={0.08} variant="up" className="mt-14 grid gap-px overflow-hidden rounded-[3px] bg-ink/8 sm:grid-cols-2">
            {category.approach.map((entry, i) => (
              <div key={entry.title} className="bg-canvas p-8 lg:p-10">
                <span className="font-display text-[0.9375rem] text-gold-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-[1.375rem] text-ink">{entry.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{entry.body}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CallToAction
        title={`Send us your ${category.name.toLowerCase()} requirement`}
        accent={`${category.name.toLowerCase()} requirement`}
        lead="Share the specification, quantity and destination. We will come back with sourcing options and a realistic timeline."
      />
    </>
  );
}
