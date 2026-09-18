import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageReveal, Parallax, Reveal } from '@/components/ScrollAnimations/Reveal';
import { ProductVisual } from '@/components/ProductCard/ProductVisual';
import { LogoMark } from '@/components/ui/Logo';
import { SPICES, GARMENTS } from '@/data/products';

export function AboutSection() {
  const spice = SPICES.products.find((p) => p.slug === 'cardamom')!;
  const garment = GARMENTS.products.find((p) => p.slug === 't-shirts')!;

  return (
    <Section id="about" tone="canvas">
      <Container size="wide">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <Parallax distance={34}>
                <ImageReveal className="aspect-3/4 rounded-[3px]">
                  <div className="h-full w-full">
                    <ProductVisual product={spice} density="lg" sizes="(max-width: 1024px) 45vw, 23vw" />
                  </div>
                </ImageReveal>
              </Parallax>

              <Parallax distance={-34} className="mt-10">
                <ImageReveal className="aspect-3/4 rounded-[3px]" delay={0.12}>
                  <div className="h-full w-full">
                    <ProductVisual product={garment} density="lg" sizes="(max-width: 1024px) 45vw, 23vw" />
                  </div>
                </ImageReveal>
              </Parallax>
            </div>

            {/* Logo plate bridging the two visuals */}
            <Reveal
              variant="scale"
              delay={0.35}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <span className="grid h-24 w-24 place-items-center rounded-full bg-surface shadow-lift ring-1 ring-ink/8 sm:h-28 sm:w-28">
                <LogoMark size={82} className="sm:!h-24 sm:!w-24" />
              </span>
            </Reveal>
          </div>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="About Value Greens Impex"
              title="An export partner built around two product lines"
              accent="two product lines"
            />

            <Reveal variant="up" delay={0.1} className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-ink-soft">
              <p>
                Value Greens Impex is an Indian export and import business working across spices
                and garments. We act as the sourcing and coordination layer between buyers abroad
                and suppliers in India — taking a written requirement, finding what matches it, and
                seeing the order through to shipment.
              </p>
              <p>
                Keeping the catalogue to two categories is a deliberate choice. It means we can hold
                real knowledge of both, quote against your actual specification, and give a straight
                answer about what is achievable at your quantity and timeline.
              </p>
            </Reveal>

            <Reveal variant="up" delay={0.18} className="mt-9">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 text-[0.9375rem] font-medium text-forest-700 transition-colors duration-300 hover:text-gold-700"
                >
                  <span className="vg-underline">More about us</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2.5 text-[0.9375rem] text-ink-muted transition-colors duration-300 hover:text-forest-700"
                >
                  <span className="vg-underline">Talk to a partner</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
