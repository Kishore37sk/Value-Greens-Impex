import { CategoryPage } from '@/components/ProductCard/CategoryPage';
import { GARMENTS } from '@/data/products';

export default function Garments() {
  return (
    <CategoryPage
      category={GARMENTS}
      seo={{
        title: 'Garments Export from India | Value Greens Impex',
        description:
          'Garment sourcing and export from India — cotton garments, t-shirts, shirts, trousers, kurtis, sarees, kidswear and home textiles for wholesale buyers, retailers and international businesses.',
      }}
      approachHeading={{
        eyebrow: 'Sourcing Approach',
        title: 'How we approach garment sourcing',
        accent: 'garment sourcing',
        lead: 'A description of our working method. Compliance, audits and certifications are agreed per order rather than claimed in advance.',
      }}
    />
  );
}
