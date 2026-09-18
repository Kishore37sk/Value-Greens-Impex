import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { COMPANY, PARTNERS, SITE_URL, WHATSAPP_NUMBER } from '@/data/company';

/**
 * Per-page metadata.
 *
 * React 19 hoists <title>, <meta> and <link> rendered anywhere in the tree
 * into <head>, so no helmet library is needed. Structured data is emitted as
 * a plain <script type="application/ld+json">.
 */

type Props = {
  title: string;
  description: string;
  /** Path only, e.g. '/products/spices'. */
  path: string;
  /** Extra JSON-LD for this page, merged after the Organization graph. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Keep a page out of the index (not used by default). */
  noIndex?: boolean;
};

const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: COMPANY.name,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo-512.png`,
  image: `${SITE_URL}/brand/og-image.jpg`,
  description: COMPANY.intro,
  slogan: COMPANY.tagline,
  address: {
    '@type': 'PostalAddress',
    addressRegion: COMPANY.address.city,
    addressCountry: 'IN',
  },
  contactPoint: PARTNERS.map((partner) => ({
    '@type': 'ContactPoint',
    name: partner.name,
    telephone: `+${partner.phoneDigits}`,
    contactType: 'sales',
    availableLanguage: ['en'],
  })),
  sameAs: [`https://wa.me/${WHATSAPP_NUMBER}`],
};

export function Seo({ title, description, path, jsonLd, noIndex = false }: Props) {
  const { pathname } = useLocation();

  // index.html ships fallback <title> and <meta name="description"> so that a
  // crawler which does not run JavaScript still sees something sensible. Once
  // React is rendering its own, those would be duplicates — and a crawler
  // reading the first match would get the generic copy on every page. Drop
  // them the first time a page declares its metadata.
  useEffect(() => {
    document.head.querySelectorAll('[data-default]').forEach((node) => node.remove());
  }, []);
  const canonical = `${SITE_URL}${path || pathname}`;
  const extra = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={COMPANY.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${SITE_URL}/brand/og-image.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${COMPANY.name} logo`} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE_URL}/brand/og-image.jpg`} />

      <script type="application/ld+json">{JSON.stringify(ORGANIZATION)}</script>
      {extra.map((entry, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </>
  );
}

/** Breadcrumb JSON-LD helper. */
export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});
