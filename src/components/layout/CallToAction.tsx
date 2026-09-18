import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Reveal, RevealText } from '@/components/ScrollAnimations/Reveal';
import { WhatsAppIcon } from '@/components/WhatsApp/WhatsAppIcon';
import { LogoMark } from '@/components/ui/Logo';
import { whatsappLinkProps } from '@/lib/whatsapp';
import { PARTNERS } from '@/data/company';
import { telUrl } from '@/lib/whatsapp';

/**
 * Closing call to action, reused at the bottom of every page.
 */
export function CallToAction({
  title = "Let's build your next global supply partnership",
  accent = 'supply partnership',
  lead = 'Send us a requirement and we will come back with sourcing options, sampling steps and a realistic timeline.',
}: {
  title?: string;
  accent?: string;
  lead?: string;
}) {
  return (
    <Section tone="soft" space="md" className="overflow-hidden">
      <Container size="wide">
        <div className="relative isolate overflow-hidden rounded-[4px] bg-forest-950 px-7 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          {/* Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -right-24 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,var(--color-leaf-500)_0%,transparent_64%)] opacity-18"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-52 -left-32 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,var(--color-gold-500)_0%,transparent_62%)] opacity-14"
          />

          <div className="relative z-10 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-20">
            <div>
              <Reveal variant="fade" duration={0.6}>
                <div className="flex items-center gap-4">
                  <span className="h-px w-10 bg-gold-500/70" />
                  <span className="vg-eyebrow text-gold-400">Start a conversation</span>
                </div>
              </Reveal>

              <RevealText
                as="h2"
                text={title}
                accent={accent}
                accentClassName="italic text-gold-400"
                delay={0.08}
                className="mt-6 text-[clamp(1.9rem,4.2vw,3.25rem)] text-canvas"
              />

              <Reveal variant="up" delay={0.14}>
                <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-canvas/65">
                  {lead}
                </p>
              </Reveal>

              <Reveal variant="up" delay={0.2}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Button
                    to="/contact"
                    size="lg"
                    variant="cream"
                  >
                    Contact Us
                  </Button>
                  <Button
                    {...whatsappLinkProps()}
                    size="lg"
                    variant="whatsapp"
                    icon={<WhatsAppIcon size={18} />}
                  >
                    WhatsApp Inquiry
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Partner card */}
            <Reveal variant="scale" delay={0.2}>
              <div className="rounded-[3px] border border-canvas/12 bg-canvas/4 p-7 backdrop-blur-xs sm:p-8">
                <div className="flex items-center gap-4">
                  <LogoMark size={52} plate />
                  <div>
                    <p className="font-display text-[1.125rem] text-canvas">Speak to a partner</p>
                    <p className="mt-0.5 text-[0.8125rem] text-canvas/50">Direct lines, no call centre</p>
                  </div>
                </div>

                <ul className="mt-7 space-y-4 border-t border-canvas/10 pt-6">
                  {PARTNERS.map((partner) => (
                    <li key={partner.phoneDigits} className="flex items-center justify-between gap-4">
                      <span className="text-[0.9375rem] text-canvas/80">{partner.name}</span>
                      <a
                        href={telUrl(partner.phoneDigits)}
                        className="shrink-0 text-[0.875rem] text-gold-400 transition-colors duration-300 hover:text-gold-200"
                      >
                        {partner.phoneDisplay}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
