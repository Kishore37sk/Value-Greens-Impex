# Value Greens Impex — Website

Marketing website for Value Greens Impex, an Indian export and import company
working in two product lines: **spices** and **garments**.

---

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run typecheck  # types only

npm run optimize:logo   # regenerate logo variants, icons and the OG card
npm run fetch:photos    # re-download the product photo originals
npm run build:images    # re-encode product images from those originals
```

Node 20+ recommended (developed on Node 24).

---

## Stack

| Concern           | Choice                                                   |
| ----------------- | -------------------------------------------------------- |
| Framework         | React 19 + TypeScript                                     |
| Build             | Vite 7                                                    |
| Styling           | Tailwind CSS v4 (CSS-first `@theme` tokens)               |
| Routing           | React Router 7                                            |
| Scroll animation  | GSAP + ScrollTrigger                                      |
| UI animation      | Framer Motion                                             |
| Smooth scrolling  | Lenis                                                     |
| Icons             | Lucide React                                              |
| Metadata          | React 19 native document metadata (no helmet dependency)  |

---

## Where to change things

Almost everything a non-developer would want to edit lives in three files:

| File                    | Contains                                                              |
| ----------------------- | --------------------------------------------------------------------- |
| `src/data/company.ts`   | Company name, address, email, hours, **partner names and phone numbers**, WhatsApp number and default message, site URL |
| `src/data/products.ts`  | Both product categories and every product in them, with copy and colours |
| `src/data/site.ts`      | Navigation, "why work with us" points, the five export process steps, values |

Brand colours, fonts, spacing and shadows are all CSS variables at the top of
`src/styles/globals.css`, inside the `@theme` block. Change a value there and
it updates across the whole site.

---

## The logo

The supplied artwork is at `src/assets/logo/value-greens-impex-logo.png`
(1254 × 1254, the original file). It is used unmodified and always rendered at
its native 1:1 ratio — never stretched or cropped.

Optimised web variants live in `public/brand/` and are generated from the
master by:

```bash
npm run optimize:logo
```

That script produces WebP + PNG at 128/256/512/1200 px, the favicon, the Apple
touch icon, PWA icons, and the Open Graph card. **If you replace the logo,
overwrite the master file and re-run that command** — nothing else needs
touching.

The logo appears in the header, the Products dropdown (on its branded rail),
the mobile menu header, the About section, the contact partner cards, the
call-to-action panel, the footer and the 404 page.

Because the artwork carries its own warm off-white background (`#FDFCF8`), the
`plate` variant of `<LogoMark />` sits it on a matching rounded tile so it
reads cleanly on dark surfaces.

---

## Product images

All 20 products ship with real photography from **[Pexels](https://www.pexels.com)**,
used under the [Pexels License](https://www.pexels.com/license/) — free for
commercial use, no attribution required. Full provenance is in
**[IMAGE-CREDITS.md](IMAGE-CREDITS.md)**.

> These are library photographs illustrating each category, **not** photographs
> of stock held by Value Greens Impex. The site never claims otherwise, and the
> hero specimen card labels them as illustrative.

### How they are served

Each product has three square WebP crops, matched to how it is actually
displayed:

| File | Width | Used by |
| ---- | ----- | ------- |
| `<slug>-sm.webp` | 400px | nav thumbnails, specimen tiles |
| `<slug>.webp` | 800px | product cards |
| `<slug>-lg.webp` | 1300px | category covers (two products only) |

`ProductVisual` builds a `srcset` from whichever variants exist and each call
site passes a `sizes` hint, so a 72px dropdown thumbnail never downloads the
file a full-width cover needs.

Squares are deliberate: the same photo appears at 1:1, 5:4 and 4:3 across the
site, and a square source crops cleanly into all three under `object-cover`.

### Regenerating the set

```bash
npm run fetch:photos    # download originals into .photo-staging/
npm run build:images    # crop and encode into public/images/
```

The product-to-photo mapping lives in `scripts/build-product-images.mjs`, so
changing a photo is one number plus a re-run.

### Using your own photography

Drop the file into `public/images/spices/` or `public/images/garments/` and
point the product at it in `src/data/products.ts`:

```ts
{
  slug: 'cumin-seeds',
  image: '/images/spices/cumin-seeds.jpg',   // the only required field
  imageSmall: '/images/spices/cumin-seeds-sm.jpg',  // optional srcset extras
  imageAlt: 'Whole cumin seeds on a spoon',
  ...
}
```

Only `image` is required. Square or near-square crops work best.

### If an image is missing

Remove `image` from a product — or let the file 404 — and it falls back to a
generated visual: a pigment field in that product's real characteristic colour
with a texture matching its form (seed, pod, powder, weave, knit, drape). It is
vector, costs nothing to download, and reads as a deliberate material swatch
rather than a broken image. See `src/components/ProductCard/ProductVisual.tsx`.

---

## WhatsApp

Configured in `src/data/company.ts`:

```ts
export const WHATSAPP_NUMBER = '919843096445';          // digits only
export const WHATSAPP_DEFAULT_MESSAGE = 'Value Greens Impex';
```

All links are built by `src/lib/whatsapp.ts`, which strips any non-digits from
the number and URL-encodes the message, producing:

```
https://wa.me/919843096445?text=Value%20Greens%20Impex
```

`wa.me` is WhatsApp's own universal handler — it opens the app on a phone and
WhatsApp Web/Desktop on a computer, so one URL covers every platform.

WhatsApp entry points: header, hero, floating button (every page), both
category pages, each product card, the contact page, the footer and the
enquiry form.

---

## The enquiry form

`src/pages/Contact/InquiryForm.tsx`.

There is **no backend**, and the site does not claim there is one. The form
validates on the client, then composes the enquiry into a WhatsApp message and
opens it for the user to review and send — a delivery path the business
already uses.

To connect a real backend, replace the body of `submitToBackend` in that file
with a `fetch` to your endpoint or a form service. Validation, error states,
focus management and the success screen already work; only the transport
changes.

---

## Animation and accessibility

- Smooth scrolling uses Lenis, tuned to stay responsive (`lerp: 0.12`). Touch
  devices keep native momentum scrolling.
- Scroll reveals are GSAP ScrollTrigger; UI transitions are Framer Motion.
- `prefers-reduced-motion: reduce` is honoured throughout: Lenis is not
  started, GSAP reveals resolve instantly, and CSS transitions/animations are
  reduced to near-zero.
- `index.html` ships with `class="no-js"`, which forces every scroll-reveal
  element to stay visible. `src/main.tsx` removes it on boot — so if the
  bundle ever fails to load, the page still reads correctly.
- The Products menu opens on hover for pointer users and on click/Enter for
  everyone. Escape closes it and returns focus to the trigger. The mobile
  sheet traps focus and closes on Escape.
- There is a skip link, and every interactive target on mobile is at least
  44 px.

---

## Routes

```
/                    Home
/about               About Us
/products            Products overview
/products/spices     Spices
/products/garments   Garments
/contact             Contact Us
*                    404
```

---

## Deploying

The build output is a static `dist/` folder. Because it is a single-page app,
the host must serve `index.html` for unknown paths. Config for the common
hosts is already included:

- **Vercel** — `vercel.json`
- **Netlify / Cloudflare Pages** — `public/_redirects`
- **Apache / cPanel** — `public/.htaccess`

Before going live, set the real domain in `src/data/company.ts` (`SITE_URL`)
and in `public/robots.txt` and `public/sitemap.xml`.

---

## Before launch

See **[CONTENT-TODO.md](CONTENT-TODO.md)** — it lists every piece of content
that is a placeholder and needs confirming by the business, and
**[IMAGE-CREDITS.md](IMAGE-CREDITS.md)** for image licensing. The site
deliberately makes no claim about certifications, years in business, export
volumes, destination countries or client names.
