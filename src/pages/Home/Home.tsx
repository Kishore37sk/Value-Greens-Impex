import { Hero } from '@/components/Hero/Hero';
import { CallToAction } from '@/components/layout/CallToAction';
import { Seo } from '@/components/seo/Seo';
import { SITE_URL } from '@/data/company';
import { AboutSection } from './AboutSection';
import { ProductsSection } from './ProductsSection';
import { WhyChooseUs } from './WhyChooseUs';
import { ExportProcess } from './ExportProcess';

const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Value Greens Impex',
  url: SITE_URL,
};

export default function Home() {
  return (
    <>
      <Seo
        title="Value Greens Impex | Indian Spices & Garments Export"
        description="Value Greens Impex is an Indian export and import company connecting global buyers with quality Indian spices and garments through specification-led sourcing, professional coordination and long-term supply partnerships."
        path="/"
        jsonLd={websiteLd}
      />

      <Hero />
      <AboutSection />
      <ProductsSection />
      <WhyChooseUs />
      <ExportProcess />
      <CallToAction />
    </>
  );
}
