import { useId, useState } from 'react';
import { cn } from '@/lib/cn';
import type { Product } from '@/data/products';

/**
 * ============================================================================
 * PRODUCT VISUAL — photograph, with a generated fallback
 * ============================================================================
 * Products ship with licensed photography (Pexels License — free commercial
 * use, no attribution required; see IMAGE-CREDITS.md). It is served as a
 * responsive WebP srcset so a 72px nav thumbnail never downloads the file a
 * full-width cover needs.
 *
 * Where a product has no photograph, it falls back to a generated visual: a
 * pigment field in that product's real characteristic colour, with a texture
 * matching its physical form. That fallback is built to read as a deliberate
 * material swatch rather than a broken image — mottled base, directional
 * light, form texture, then a vignette — and being vector it costs nothing to
 * download and stays sharp at any size.
 *
 * It also covers the failure case: if a photograph 404s at runtime, the
 * generated visual takes over instead of leaving a gap on the page.
 *
 * TO USE YOUR OWN PHOTOGRAPH
 *   1. Put the file in `public/images/spices/` or `public/images/garments/`
 *   2. Set `image: '/images/spices/cumin-seeds.jpg'` on that product
 *      (`imageSmall` / `imageWide` are optional srcset extras)
 * ============================================================================
 */

/** Deterministic PRNG so a product's visual never changes between renders. */
function seededRandom(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i += 1) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type VisualProps = {
  product: Pick<
    Product,
    'slug' | 'name' | 'tone' | 'toneAlt' | 'texture' | 'image' | 'imageSmall' | 'imageWide' | 'imageAlt'
  >;
  className?: string;
  /** Larger surfaces get more detail from the generated fallback. */
  density?: 'sm' | 'md' | 'lg';
  /**
   * How wide this image renders, as a `sizes` attribute. Getting it roughly
   * right is what lets the browser skip the large files on small cards.
   */
  sizes?: string;
  /** Above-the-fold images should not be lazy-loaded. */
  priority?: boolean;
};

export function ProductVisual({
  product,
  className,
  density = 'md',
  sizes = '(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw',
  priority = false,
}: VisualProps) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const uid = useId().replace(/:/g, '');
  const { slug, name, tone, toneAlt, texture, image, imageSmall, imageWide, imageAlt } = product;

  if (image && !photoFailed) {
    // Only advertise widths that actually exist, so the browser is never
    // pointed at a missing file.
    const srcSet =
      [
        imageSmall ? `${imageSmall} 400w` : null,
        `${image} 800w`,
        imageWide ? `${imageWide} 1300w` : null,
      ]
        .filter(Boolean)
        .join(', ') || undefined;

    return (
      <img
        src={image}
        srcSet={srcSet}
        sizes={sizes}
        alt={imageAlt ?? name}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        // If the photograph ever goes missing, fall back to the generated
        // visual rather than leaving a broken image on the page.
        onError={() => setPhotoFailed(true)}
        className={cn('h-full w-full object-cover', className)}
      />
    );
  }

  const rand = seededRandom(slug);
  const detail = { sm: 0.5, md: 1, lg: 1.5 }[density];

  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${name} — illustrative colour and texture reference`}
      className={cn('h-full w-full', className)}
    >
      <defs>
        {/* Pigment field, lit from the upper left. */}
        <radialGradient id={`field-${uid}`} cx="32%" cy="22%" r="96%">
          <stop offset="0%" stopColor={toneAlt} />
          <stop offset="46%" stopColor={tone} />
          <stop offset="100%" stopColor={tone} stopOpacity="0.9" />
        </radialGradient>

        {/* Directional sheen across the surface. */}
        <linearGradient id={`sheen-${uid}`} x1="0%" y1="0%" x2="76%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.26" />
          <stop offset="42%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#04130a" stopOpacity="0.22" />
        </linearGradient>

        {/* Vignette — keeps the edges from feeling flat. */}
        <radialGradient id={`vig-${uid}`} cx="46%" cy="40%" r="82%">
          <stop offset="48%" stopColor="#04130a" stopOpacity="0" />
          <stop offset="100%" stopColor="#04130a" stopOpacity="0.46" />
        </radialGradient>

        {/* Soft mottling so the base is never a single flat colour. */}
        <radialGradient id={`mottle-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={toneAlt} stopOpacity="0.5" />
          <stop offset="100%" stopColor={toneAlt} stopOpacity="0" />
        </radialGradient>

        {/* Milled powder: two speckle scales, offset so they never align. */}
        <pattern id={`powder-${uid}`} width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="1.5" fill={toneAlt} fillOpacity="0.78" />
          <circle cx="7.5" cy="8" r="1.3" fill="#04130a" fillOpacity="0.32" />
          <circle cx="9.5" cy="1.5" r="0.9" fill={toneAlt} fillOpacity="0.62" />
          <circle cx="4.5" cy="9.5" r="0.85" fill="#04130a" fillOpacity="0.24" />
          <circle cx="5.5" cy="5" r="0.7" fill={toneAlt} fillOpacity="0.5" />
          <circle cx="0.5" cy="7.5" r="0.6" fill="#04130a" fillOpacity="0.2" />
        </pattern>

        {/* Woven cloth: warp and weft with a visible over-under rhythm. */}
        <pattern id={`weave-${uid}`} width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 3.5h14M0 10.5h14" stroke={toneAlt} strokeWidth="2.6" strokeOpacity="0.42" />
          <path d="M3.5 0v14M10.5 0v14" stroke="#04130a" strokeWidth="2.6" strokeOpacity="0.15" />
          <path d="M0 3.5h3.5M7 10.5h3.5" stroke="#04130a" strokeWidth="2.6" strokeOpacity="0.1" />
        </pattern>

        {/* Knitted jersey: interlocking loops in offset rows. */}
        <pattern id={`knit-${uid}`} width="22" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M-11 14c2.75-11 8.25-11 11 0 2.75-11 8.25-11 11 0 2.75-11 8.25-11 11 0"
            fill="none"
            stroke={toneAlt}
            strokeWidth="2.6"
            strokeOpacity="0.46"
            strokeLinecap="round"
          />
          <path
            d="M-11 5c2.75-11 8.25-11 11 0 2.75-11 8.25-11 11 0 2.75-11 8.25-11 11 0"
            fill="none"
            stroke="#04130a"
            strokeWidth="2.4"
            strokeOpacity="0.16"
            strokeLinecap="round"
          />
        </pattern>
      </defs>

      {/* --- base ------------------------------------------------------- */}
      <rect width="400" height="400" fill={`url(#field-${uid})`} />

      {/* Tonal mottling: a few soft blooms of the lighter tone. */}
      <g>
        {Array.from({ length: 4 }).map((_, i) => (
          <circle
            key={i}
            cx={rand() * 400}
            cy={rand() * 400}
            r={70 + rand() * 90}
            fill={`url(#mottle-${uid})`}
            opacity={0.35 + rand() * 0.3}
          />
        ))}
      </g>

      {/* --- form texture ----------------------------------------------- */}
      {texture === 'powder' && (
        <>
          {/* Loose piles, as powder actually sits. */}
          {Array.from({ length: 3 }).map((_, i) => (
            <ellipse
              key={i}
              cx={60 + rand() * 280}
              cy={90 + rand() * 250}
              rx={70 + rand() * 60}
              ry={40 + rand() * 32}
              fill={toneAlt}
              fillOpacity={0.2 + rand() * 0.16}
            />
          ))}
          <rect width="400" height="400" fill={`url(#powder-${uid})`} />
        </>
      )}

      {texture === 'weave' && (
        <>
          <rect width="400" height="400" fill={`url(#weave-${uid})`} />
          {/* Slubs — the irregular thicker threads real cotton always has.
              Kept to partial runs: a full-width stroke reads as a seam across
              the swatch rather than as a flaw in the yarn. */}
          {Array.from({ length: Math.round(11 * detail) }).map((_, i) => {
            const y = rand() * 400;
            const x = rand() * 300;
            const len = 60 + rand() * 180;
            return (
              <path
                key={i}
                d={`M${x} ${y} h${len}`}
                stroke={rand() > 0.5 ? toneAlt : '#04130a'}
                strokeWidth={1 + rand() * 1.4}
                strokeOpacity={0.09 + rand() * 0.1}
              />
            );
          })}
        </>
      )}

      {texture === 'knit' && (
        <>
          <rect width="400" height="400" fill={`url(#knit-${uid})`} />
          {/* Row shading gives the knit some relief. */}
          {Array.from({ length: 11 }).map((_, i) => (
            <rect
              key={i}
              y={i * 36}
              width="400"
              height="18"
              fill="#04130a"
              fillOpacity="0.045"
            />
          ))}
        </>
      )}

      {texture === 'drape' && (
        <g>
          {Array.from({ length: 6 }).map((_, i) => {
            const x = -50 + i * 82 + rand() * 20;
            const fold = `M${x} -20 C ${x + 50} 110, ${x - 36} 250, ${x + 32} 420 L ${x + 62} 420 C ${x - 4} 250, ${x + 80} 110, ${x + 30} -20 Z`;
            return (
              <g key={i}>
                <path d={fold} fill="#04130a" fillOpacity="0.16" />
                {/* Highlight catching the edge of each fold */}
                <path
                  d={`M${x + 52} -20 C ${x - 14} 110, ${x + 70} 250, ${x + 22} 420`}
                  fill="none"
                  stroke={toneAlt}
                  strokeWidth={7 + rand() * 6}
                  strokeOpacity="0.3"
                />
              </g>
            );
          })}
        </g>
      )}

      {texture === 'seed' && (
        <g>
          {Array.from({ length: Math.round(48 * detail) }).map((_, i) => {
            const cx = rand() * 400;
            const cy = rand() * 400;
            const r = 6 + rand() * 7;
            const rot = rand() * 180;
            return (
              <g key={i} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
                {/* Contact shadow, then the seed, then a specular sliver. */}
                <ellipse cy={r * 0.16} rx={r * 1.02} ry={r * 0.44} fill="#04130a" fillOpacity="0.28" />
                <ellipse rx={r * 0.94} ry={r * 0.38} fill={toneAlt} fillOpacity={0.6 + rand() * 0.28} />
                <ellipse
                  cx={-r * 0.2}
                  cy={-r * 0.1}
                  rx={r * 0.34}
                  ry={r * 0.1}
                  fill="#ffffff"
                  fillOpacity="0.3"
                />
              </g>
            );
          })}
        </g>
      )}

      {texture === 'pod' && (
        <g>
          {Array.from({ length: Math.round(22 * detail) }).map((_, i) => {
            const cx = rand() * 400;
            const cy = rand() * 400;
            const len = 34 + rand() * 46;
            const rot = rand() * 360;
            const w = len * 0.3;
            return (
              <g key={i} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
                <path
                  d={`M${-len / 2} 2 Q 0 ${-w + 4}, ${len / 2} 2 Q 0 ${w + 4}, ${-len / 2} 2 Z`}
                  fill="#04130a"
                  fillOpacity="0.3"
                />
                <path
                  d={`M${-len / 2} 0 Q 0 ${-w}, ${len / 2} 0 Q 0 ${w}, ${-len / 2} 0 Z`}
                  fill={toneAlt}
                  fillOpacity={0.58 + rand() * 0.28}
                />
                {/* Seam line down the middle */}
                <path
                  d={`M${-len / 2 + 4} 0 H ${len / 2 - 4}`}
                  stroke="#04130a"
                  strokeWidth="1"
                  strokeOpacity="0.28"
                />
              </g>
            );
          })}
        </g>
      )}

      {/* --- light and depth --------------------------------------------- */}
      <rect width="400" height="400" fill={`url(#sheen-${uid})`} />
      <rect width="400" height="400" fill={`url(#vig-${uid})`} />
    </svg>
  );
}
