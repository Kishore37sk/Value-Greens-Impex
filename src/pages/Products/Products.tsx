import { PageHero } from '@/components/Hero/PageHero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CategoryCard } from '@/components/ProductCard/CategoryCard';
import { CallToAction } from '@/components/layout/CallToAction';
import { Reveal } from '@/components/ScrollAnimations/Reveal';
import { Seo, breadcrumbLd } from '@/components/seo/Seo';
import { CATEGORIES } from '@/data/products';

export default function Products() {
  return (
    <>
      <Seo
        title="Products | Indian Spices & Garments Export — Value Greens Impex"
        description="Value Greens Impex exports two product lines from India: spices — whole seeds, powders and pods — and garments, covering cotton apparel, ethnic wear and home textiles."
        path="/products"
        jsonLd={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ])}
      />

      <PageHero
        eyebrow="Our Products"
        title="Two product lines, sourced to specification"
        accent="to specification"
        lead="Spices and garments. A deliberately narrow catalogue, so that both categories are understood properly rather than listed generically."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      />

      <Section tone="canvas">
        <Container size="wide">
          <div className="grid gap-14 md:grid-cols-2 md:gap-10 lg:gap-14">
            {CATEGORIES.map((category, index) => (
              <CategoryCard key={category.slug} category={category} index={index} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="soft" space="md">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionHeading
              eyebrow="How the catalogue works"
              title="A starting point, not a fixed stock list"
              accent="not a fixed stock list"
            />

            <Reveal
              variant="up"
              delay={0.1}
              className="space-y-5 text-[1.0625rem] leading-relaxed text-ink-soft"
            >
              <p>
                The items listed under each category show the kind of products we source. They are
                not a live inventory. Availability, grade, packing and lead time depend on the
                season, the quantity and the destination market, so every one of those is confirmed
                against your specific enquiry.
              </p>
              <p>
                That also means the list is not a limit. If your requirement sits within spices or
                garments but is not shown, send it across — we will give you a straight answer on
                whether we can source it.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CallToAction />
    </>
  );
}
