import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/Hero/PageHero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ScrollAnimations/Reveal';
import { WhatsAppIcon } from '@/components/WhatsApp/WhatsAppIcon';
import { LogoMark } from '@/components/ui/Logo';
import { Seo, breadcrumbLd } from '@/components/seo/Seo';
import { COMPANY, PARTNERS } from '@/data/company';
import { telUrl, whatsappLinkProps } from '@/lib/whatsapp';
import { InquiryForm } from './InquiryForm';

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us | Value Greens Impex — Spices & Garments Export"
        description="Contact Value Greens Impex about Indian spice and garment sourcing. Speak directly to a partner by phone or WhatsApp, or send an enquiry with your specification."
        path="/contact"
        jsonLd={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ])}
      />

      <PageHero
        eyebrow="Contact Us"
        title="Talk directly to the people handling your order"
        accent="handling your order"
        lead="Both partners are reachable by phone and WhatsApp. Send a requirement and we will come back with sourcing options and a realistic timeline."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      {/* --------------------------- partner cards --------------------------- */}
      <Section tone="canvas" space="md">
        <Container size="wide">
          <SectionHeading
            eyebrow="Speak to a Partner"
            title="Direct lines, no call centre"
            accent="no call centre"
          />

          <Reveal stagger={0.1} variant="up" className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {PARTNERS.map((partner) => (
              <div
                key={partner.phoneDigits}
                className="group relative overflow-hidden rounded-[3px] border border-ink/8 bg-surface p-8 transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-brand)] hover:-translate-y-1 hover:border-forest-700/25 hover:shadow-lift lg:p-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold-500 transition-transform duration-600 ease-[var(--ease-brand)] group-hover:scale-x-100"
                />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="vg-eyebrow">{partner.role}</p>
                    <h3 className="mt-3 font-display text-[1.75rem] text-ink">{partner.name}</h3>
                  </div>
                  <LogoMark size={48} className="opacity-90" />
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={telUrl(partner.phoneDigits)}
                    className="inline-flex h-11 items-center gap-2.5 rounded-full border border-forest-700/25 px-5 text-[0.875rem] font-medium text-forest-800 transition-all duration-300 ease-[var(--ease-brand)] hover:border-forest-700/60 hover:bg-forest-700/5"
                  >
                    <Phone size={15} className="text-gold-600" aria-hidden="true" />
                    {partner.phoneDisplay}
                  </a>

                  {partner.whatsapp && (
                    <a
                      {...whatsappLinkProps()}
                      className="inline-flex h-11 items-center gap-2.5 rounded-full bg-[#1FA855] px-5 text-[0.875rem] font-medium text-white transition-all duration-300 ease-[var(--ease-brand)] hover:bg-[#188F47] hover:shadow-[0_10px_24px_-12px_rgb(31_168_85/0.9)]"
                    >
                      <WhatsAppIcon size={16} />
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))}
          </Reveal>

          {/* Business details */}
          <Reveal
            stagger={0.07}
            variant="up"
            className="mt-6 grid gap-px overflow-hidden rounded-[3px] bg-ink/8 sm:grid-cols-3 lg:mt-8"
          >
            {[
              { icon: Mail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
              { icon: MapPin, label: 'Based in', value: COMPANY.address.full },
              { icon: Clock, label: 'Business hours', value: COMPANY.hours },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="bg-canvas p-7">
                <span className="inline-grid h-10 w-10 place-items-center rounded-full bg-forest-700/8 text-forest-700">
                  <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <p className="mt-4 text-[0.6875rem] font-medium tracking-[0.18em] text-ink-muted uppercase">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="mt-1.5 block text-[0.9375rem] text-ink transition-colors duration-300 hover:text-forest-700"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-1.5 text-[0.9375rem] text-ink">{value}</p>
                )}
              </div>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* ------------------------------ the form ----------------------------- */}
      <Section tone="soft" space="md">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Send an Enquiry"
                title="Tell us what you need"
                accent="what you need"
              />

              <Reveal
                variant="up"
                delay={0.1}
                className="mt-7 space-y-5 text-[1rem] leading-relaxed text-ink-soft"
              >
                <p>
                  The more you can tell us up front — product, form, quantity, packing and
                  destination — the more useful our first reply will be.
                </p>
                <p>
                  Not sure of the details yet? Send what you have. We will ask the rest.
                </p>
              </Reveal>

              <Reveal variant="up" delay={0.18}>
                <div className="mt-8 rounded-[3px] border border-gold-500/25 bg-gold-100/40 p-6">
                  <p className="text-[0.8125rem] leading-relaxed text-ink-soft">
                    <strong className="font-medium text-ink">How this form works.</strong> No server
                    is connected yet, so nothing is stored on this website. Submitting opens
                    WhatsApp with your enquiry composed and ready for you to review and send.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal variant="up" delay={0.12}>
              <div className="rounded-[3px] border border-ink/8 bg-canvas p-7 sm:p-9 lg:p-10">
                <InquiryForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
