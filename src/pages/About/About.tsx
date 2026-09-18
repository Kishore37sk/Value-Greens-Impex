import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/Hero/PageHero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CallToAction } from '@/components/layout/CallToAction';
import { ImageReveal, Parallax, Reveal } from '@/components/ScrollAnimations/Reveal';
import { ProductVisual } from '@/components/ProductCard/ProductVisual';
import { LogoMark } from '@/components/ui/Logo';
import { Seo, breadcrumbLd } from '@/components/seo/Seo';
import { CATEGORIES, SPICES, GARMENTS } from '@/data/products';
import { VALUES } from '@/data/site';
import { COMPANY } from '@/data/company';

export default function About() {
  const spice = SPICES.products.find((p) => p.slug === 'cumin-seeds')!;
  const garment = GARMENTS.products.find((p) => p.slug === 'shirts')!;

  return (
    <>
      <Seo
        title="About Us | Value Greens Impex — Indian Export & Import"
        description="Value Greens Impex is an Indian export and import company focused on two product lines — spices and garments — working as the sourcing and coordination partner for buyers abroad."
        path="/about"
        jsonLd={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />

      <PageHero
        eyebrow="About Us"
        title="A sourcing partner in India, working to your brief"
        accent="to your brief"
        lead={COMPANY.intro}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* ---------------------------- introduction ---------------------------- */}
      <Section tone="canvas" space="md">
        <Container size="wide">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Company Introduction"
                title="Built around doing two things properly"
                accent="two things properly"
              />

              <Reveal
                variant="up"
                delay={0.1}
                className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-ink-soft"
              >
                <p>
                  Value Greens Impex operates as the bridge between buyers abroad and suppliers in
                  India. A buyer sends a requirement; we identify sourcing options, confirm the
                  specification in writing, coordinate the order and support the export
                  documentation through to shipment.
                </p>
                <p>
                  We work in spices and garments. Those two categories have very different supply
                  chains, and covering them properly takes attention — which is exactly why we have
                  not added a third. When an enquiry falls outside them, we say so rather than
                  taking it on.
                </p>
                <p>
                  The business is run directly by its partners. When you write to us, you are
                  writing to the people who will handle the order.
                </p>
              </Reveal>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                <Parallax distance={30}>
                  <ImageReveal className="aspect-3/4 rounded-[3px]">
                    <div className="h-full w-full">
                      <ProductVisual product={spice} density="lg" sizes="(max-width: 1024px) 45vw, 23vw" />
                    </div>
                  </ImageReveal>
                </Parallax>
                <Parallax distance={-30} className="mt-12">
                  <ImageReveal className="aspect-3/4 rounded-[3px]" delay={0.12}>
                    <div className="h-full w-full">
                      <ProductVisual product={garment} density="lg" sizes="(max-width: 1024px) 45vw, 23vw" />
                    </div>
                  </ImageReveal>
                </Parallax>
              </div>

              <Reveal
                variant="scale"
                delay={0.3}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <span className="grid h-24 w-24 place-items-center rounded-full bg-surface shadow-lift ring-1 ring-ink/8 sm:h-28 sm:w-28">
                  <LogoMark size={82} className="sm:!h-24 sm:!w-24" />
                </span>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ----------------------------- focus ------------------------------ */}
      <Section tone="soft" space="md">
        <Container size="wide">
          <SectionHeading
            eyebrow="Business Focus"
            title="Where our attention goes"
            accent="attention goes"
            lead="Two product lines, each with its own sourcing logic."
          />

          <Reveal stagger={0.1} variant="up" className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={category.path}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[3px] border border-ink/8 bg-canvas p-8 transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-brand)] hover:-translate-y-1 hover:border-forest-700/25 hover:shadow-lift lg:p-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold-500 transition-transform duration-600 ease-[var(--ease-brand)] group-hover:scale-x-100"
                />

                <div>
                  <h3 className="font-display text-[1.75rem] text-ink transition-colors duration-300 group-hover:text-forest-700">
                    {category.name}
                  </h3>
                  <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft">
                    {category.shortDescription}
                  </p>
                </div>

                <span className="mt-8 inline-flex items-center gap-2 text-[0.875rem] font-medium text-forest-700">
                  Explore {category.name.toLowerCase()}
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* ----------------------------- values ----------------------------- */}
      <Section tone="canvas" space="md">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <SectionHeading
              eyebrow="Our Values"
              title="How we prefer to do business"
              accent="do business"
            />

            <Reveal stagger={0.08} variant="up" className="space-y-px overflow-hidden rounded-[3px] bg-ink/8">
              {VALUES.map((value) => (
                <div key={value.title} className="bg-canvas py-7 pr-4 pl-0 sm:pl-0">
                  <h3 className="font-display text-[1.375rem] text-ink">{value.title}</h3>
                  <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
                    {value.body}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* -------------------------- relationships ------------------------- */}
      <Section tone="soft" space="md">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Buyer Relationships"
                title="What working with us looks like"
                accent="looks like"
              />

              <Reveal
                variant="up"
                delay={0.1}
                className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-ink-soft"
              >
                <p>
                  Most enquiries start on WhatsApp or email with a short brief. From there we ask
                  the questions that matter — form, quantity, packing, destination, timeline — and
                  come back with what is realistic rather than what sounds best.
                </p>
                <p>
                  Once an order is confirmed, coordination stays with the same person. You are not
                  passed between departments, and you do not have to re-explain your requirement
                  each time you write.
                </p>
              </Reveal>
            </div>

            {/* Editorial note about placeholder content */}
            <Reveal variant="up" delay={0.16}>
              <aside className="rounded-[3px] border border-gold-500/25 bg-gold-100/40 p-7 lg:p-8">
                <h3 className="font-display text-[1.25rem] text-ink">A note on this page</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                  This site deliberately makes no claim about certifications, years in business,
                  export volumes, destination countries or client names. Those details belong to the
                  business to confirm.
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                  Product imagery throughout the site is licensed library
                  photography illustrating each category, not photographs of
                  stock we hold.
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                  Once verified, details can be added in{' '}
                  <code className="rounded-sm bg-ink/6 px-1.5 py-0.5 font-mono text-[0.8125rem]">
                    src/data/company.ts
                  </code>{' '}
                  and this note removed.
                </p>
              </aside>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CallToAction
        title="Tell us what you are sourcing"
        accent="what you are sourcing"
        lead="A short brief is enough to start the conversation. We will ask for whatever else we need."
      />
    </>
  );
}
