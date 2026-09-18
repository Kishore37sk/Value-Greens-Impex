import { CategoryPage } from '@/components/ProductCard/CategoryPage';
import { SPICES } from '@/data/products';

export default function Spices() {
  return (
    <CategoryPage
      category={SPICES}
      seo={{
        title: 'Indian Spices Export | Value Greens Impex',
        description:
          'Indian spice exporter sourcing cumin, coriander, fennel, fenugreek, mustard, turmeric, red chilli, black pepper and ground spice powders for international buyers, wholesalers and distributors.',
      }}
      approachHeading={{
        eyebrow: 'Sourcing & Quality',
        title: 'How we approach spice sourcing',
        accent: 'spice sourcing',
        lead: 'A description of our working method. Grades, testing and certifications are agreed per order rather than claimed in advance.',
      }}
    />
  );
}
