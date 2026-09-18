import {
  ClipboardCheck,
  FileText,
  Handshake,
  Layers,
  MessageSquare,
  Search,
  type LucideIcon,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ScrollAnimations/Reveal';
import { BENEFITS } from '@/data/site';

const ICONS: Record<string, LucideIcon> = {
  MessageSquare,
  Search,
  Layers,
  ClipboardCheck,
  FileText,
  Handshake,
};

export function WhyChooseUs() {
  return (
    <Section id="why-us" tone="canvas">
      <Container size="wide">
        <SectionHeading
          eyebrow="Why Work With Us"
          title="What a buyer can expect from us"
          accent="expect from us"
          lead="Everything below describes how we work — not a claim about certifications, volumes or awards."
        />

        <Reveal
          stagger={0.09}
          variant="up"
          className="mt-16 grid gap-px overflow-hidden rounded-[3px] bg-ink/8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3"
        >
          {BENEFITS.map((benefit) => {
            const Icon = ICONS[benefit.icon] ?? Handshake;
            return (
              <div
                key={benefit.id}
                className="group relative bg-canvas p-8 transition-colors duration-500 hover:bg-surface lg:p-10"
              >
                {/* Gold rule that draws in on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold-500 transition-transform duration-600 ease-[var(--ease-brand)] group-hover:scale-x-100"
                />

                <span className="inline-grid h-12 w-12 place-items-center rounded-full bg-forest-700/8 text-forest-700 transition-all duration-500 ease-[var(--ease-brand)] group-hover:bg-forest-700 group-hover:text-canvas">
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>

                <h3 className="mt-6 font-display text-[1.375rem] text-ink">{benefit.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{benefit.body}</p>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </Section>
  );
}
