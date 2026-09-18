import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LogoMark } from '@/components/ui/Logo';
import { WhatsAppIcon } from '@/components/WhatsApp/WhatsAppIcon';
import { COMPANY, PARTNERS } from '@/data/company';
import { CATEGORIES } from '@/data/products';
import { NAV_ITEMS } from '@/data/site';
import { telUrl, whatsappLinkProps } from '@/lib/whatsapp';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-forest-950 text-canvas/70">
      {/* Quiet aura so the dark block is not flat */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-20 h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,var(--color-forest-600)_0%,transparent_66%)] opacity-25"
      />

      <Container size="wide" className="relative z-10">
        <div className="grid gap-12 border-b border-canvas/10 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" aria-label={`${COMPANY.name} — home`} className="inline-flex items-center gap-4">
              <LogoMark size={64} plate />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[1.25rem] text-canvas">
                  Value Greens <span className="text-gold-400">Impex</span>
                </span>
                <span className="mt-1.5 text-[0.5625rem] font-medium tracking-[0.2em] text-canvas/45 uppercase">
                  Spices &amp; Garments · India
                </span>
              </span>
            </Link>

            <p className="mt-6 text-[0.9375rem] leading-relaxed text-canvas/55">
              {COMPANY.tagline}
            </p>

            <a
              {...whatsappLinkProps()}
              className="mt-7 inline-flex h-11 items-center gap-2.5 rounded-full bg-[#1FA855] px-6 text-[0.875rem] font-medium text-white transition-all duration-300 ease-[var(--ease-brand)] hover:bg-[#188F47] hover:shadow-[0_10px_24px_-12px_rgb(31_168_85/0.9)]"
            >
              <WhatsAppIcon size={17} />
              WhatsApp Inquiry
            </a>
          </div>

          {/* Products */}
          <nav aria-label="Products">
            <h2 className="text-[0.6875rem] font-sans font-medium tracking-[0.2em] text-gold-400 uppercase">
              Products
            </h2>
            <ul className="mt-6 space-y-3.5">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={category.path}
                    className="group inline-flex items-center gap-1.5 text-[0.9375rem] text-canvas/60 transition-colors duration-300 hover:text-canvas"
                  >
                    {category.name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="text-[0.9375rem] text-canvas/60 transition-colors duration-300 hover:text-canvas"
                >
                  All Products
                </Link>
              </li>
            </ul>
          </nav>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h2 className="text-[0.6875rem] font-sans font-medium tracking-[0.2em] text-gold-400 uppercase">
              Company
            </h2>
            <ul className="mt-6 space-y-3.5">
              {NAV_ITEMS.map((navItem) => (
                <li key={navItem.path}>
                  <Link
                    to={navItem.path}
                    className="text-[0.9375rem] text-canvas/60 transition-colors duration-300 hover:text-canvas"
                  >
                    {navItem.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-[0.6875rem] font-sans font-medium tracking-[0.2em] text-gold-400 uppercase">
              Contact
            </h2>

            <ul className="mt-6 space-y-4">
              {PARTNERS.map((partner) => (
                <li key={partner.phoneDigits}>
                  <p className="text-[0.9375rem] text-canvas">{partner.name}</p>
                  <a
                    href={telUrl(partner.phoneDigits)}
                    className="mt-1 inline-flex items-center gap-2 text-[0.875rem] text-canvas/55 transition-colors duration-300 hover:text-gold-400"
                  >
                    <Phone size={13} aria-hidden="true" />
                    {partner.phoneDisplay}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-6 space-y-3 border-t border-canvas/10 pt-5 text-[0.875rem]">
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-2 text-canvas/55 transition-colors duration-300 hover:text-gold-400"
                >
                  <Mail size={13} aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-canvas/55">
                <MapPin size={13} aria-hidden="true" />
                {COMPANY.address.full}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 py-7 text-[0.8125rem] text-canvas/40 sm:flex-row sm:items-center">
          <p>
            © {year} {COMPANY.legalLine}. All rights reserved.
          </p>
          <p>{COMPANY.businessType}</p>
        </div>
      </Container>
    </footer>
  );
}
