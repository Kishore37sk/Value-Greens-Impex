import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CategoryCard } from '@/components/ProductCard/CategoryCard';
import { CATEGORIES } from '@/data/products';

export function ProductsSection() {
  return (
    <Section id="products" tone="soft">
      <Container size="wide">
        <SectionHeading
          eyebrow="Our Products"
          title="Two categories, sourced to your specification"
          accent="your specification"
          lead="Spices and garments — each sourced against a written brief rather than offered from a fixed stock list."
        />

        <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-10 lg:mt-20 lg:gap-14">
          {CATEGORIES.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
