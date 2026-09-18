import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/WhatsApp/WhatsAppIcon';
import { Parallax } from '@/components/ScrollAnimations/Reveal';
import { HeroBackdrop } from './HeroBackdrop';
import { SpecimenCard } from './SpecimenCard';
import { whatsappLinkProps } from '@/lib/whatsapp';
import { SPICES, GARMENTS } from '@/data/products';
import { COMPANY } from '@/data/company';

/**
 * Home page hero.
 *
 * Entrance is a single framer-motion sequence rather than scroll-triggered,
 * because this content is on screen before any scrolling happens. Everything
 * animates with transform and opacity only.
 */

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const rise = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const maskWord = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 1, ease } },
};

const HEADLINE = ['Bringing', "India's", 'Quality', 'to', 'the', 'World'];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden pt-[var(--nav-h)] pb-16 lg:min-h-screen">
      <HeroBackdrop />

      <Container size="wide" className="relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20"
        >
          {/* ------------------------------ copy ------------------------------ */}
          <div className="max-w-2xl">
            <motion.div variants={rise} className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold-500/70" />
              <span className="vg-eyebrow text-gold-400">{COMPANY.businessType}</span>
            </motion.div>

            <h1 className="mt-7 font-display text-[clamp(2.7rem,7vw,5.1rem)] leading-[1.04] text-canvas">
              {HEADLINE.map((word, i) => (
                <Fragment key={word}>
                  {/* The space must live outside the mask: trailing whitespace
                      inside an inline-block is trimmed, which closes the gap
                      between words entirely. */}
                  <span className="-mr-[0.14em] inline-block overflow-hidden pr-[0.14em] pb-[0.1em] align-bottom">
                    <motion.span
                      variants={maskWord}
                      className={i >= 4 ? 'inline-block text-gold-400 italic' : 'inline-block'}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {i < HEADLINE.length - 1 ? ' ' : null}
                </Fragment>
              ))}
            </h1>

            <motion.p
              variants={rise}
              className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-canvas/70 sm:text-[1.1875rem]"
            >
              Value Greens Impex connects global buyers with Indian spices and garments through
              specification-led sourcing, professional coordination and long-term supply
              relationships.
            </motion.p>

            <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-3">
              <Button
                to="/products"
                size="lg"
                variant="cream"
                icon={
                  <ArrowRight
                    size={17}
                    className="order-2 transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-1"
                  />
                }
              >
                Explore Our Products
              </Button>

              <Button to="/contact" size="lg" variant="light">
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
            </motion.div>

            {/* Category quick links */}
            <motion.div
              variants={rise}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-canvas/12 pt-7"
            >
              <span className="text-[0.6875rem] font-medium tracking-[0.2em] text-canvas/40 uppercase">
                Product lines
              </span>
              {[SPICES, GARMENTS].map((category) => (
                <Link
                  key={category.slug}
                  to={category.path}
                  className="group flex items-center gap-2 text-[0.9375rem] text-canvas/75 transition-colors duration-300 hover:text-gold-400"
                >
                  {category.name}
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-1"
                  />
                </Link>
              ))}
            </motion.div>
          </div>

          {/* ---------------------------- visual ---------------------------- */}
          <motion.div variants={rise} className="relative mx-auto hidden w-full max-w-md lg:block">
            <Parallax distance={28}>
              <SpecimenCard />
            </Parallax>

            {/* Gold frame offset behind the card, for depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 -right-5 -bottom-5 -left-5 -z-10 rounded-[3px] border border-gold-500/25"
            />
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-label="Scroll to learn more"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-canvas/45 transition-colors duration-300 hover:text-gold-400 md:flex"
      >
        <span className="text-[0.625rem] tracking-[0.22em] uppercase">Scroll</span>
        <ArrowDown size={15} className="motion-safe:animate-[vg-nudge_2.2s_ease-in-out_infinite]" />
      </motion.a>
    </section>
  );
}
