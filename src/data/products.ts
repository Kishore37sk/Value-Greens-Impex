/**
 * ============================================================================
 * PRODUCT CATALOGUE
 * ============================================================================
 * Two categories only: Spices and Garments.
 *
 * IMPORTANT — every item below is a PROPOSED catalogue entry. Confirm which
 * products Value Greens Impex actually supplies before publishing, and delete
 * any that do not apply. Nothing here claims grades, certifications or stock.
 *
 * IMAGES
 * Photographs live in `public/images/<category>/` and are generated from the
 * staged originals by `npm run build:images`. Each product points at them
 * through `image` (800px) plus the optional `imageSmall` (400px) and
 * `imageWide` (1300px) variants, which feed the responsive srcset.
 *
 * All photography is licensed under the Pexels License — free for commercial
 * use, no attribution required. Provenance is recorded in IMAGE-CREDITS.md.
 *
 * To swap in your own photograph, drop the file into the same folder and
 * point `image` at it; `imageSmall`/`imageWide` are optional. Remove `image`
 * entirely and the generated colour-and-texture visual returns.
 * ============================================================================
 */

export type CategorySlug = 'spices' | 'garments';

export type Product = {
  slug: string;
  name: string;
  /** Botanical or fabric name, shown as a quiet subtitle. */
  subtitle?: string;
  description: string;
  /** Short buyer-facing notes: forms, packing options, use cases. */
  notes: string[];
  /** Base pigment/fabric colour used by the generated placeholder visual. */
  tone: string;
  /** Secondary tone for depth in the generated visual. */
  toneAlt: string;
  /** Photograph shown on cards and covers. Omit it and the generated
   *  colour-and-texture visual is used instead. */
  image?: string;
  /** Optional 400px variant, added to srcset for thumbnails and phones. */
  imageSmall?: string;
  /** Optional 1300px variant, for products used as full-width covers. */
  imageWide?: string;
  /** Alt text for the photograph. Falls back to the product name. */
  imageAlt?: string;
  /** Visual treatment used when no photograph is set. */
  texture: 'seed' | 'powder' | 'pod' | 'weave' | 'knit' | 'drape';
};

export type Category = {
  slug: CategorySlug;
  name: string;
  path: string;
  /** Used in the navigation dropdown. */
  menuDescription: string;
  /** Used on cards and listings. */
  shortDescription: string;
  /** Page hero copy. */
  heroTitle: string;
  heroLead: string;
  /** Long-form introduction on the category page. */
  intro: string[];
  /** Filter groups on the category page. */
  groups: { id: string; label: string }[];
  products: (Product & { group: string })[];
  /** Sourcing / quality approach bullets — process only, no certifications. */
  approach: { title: string; body: string }[];
};

/* -------------------------------------------------------------------------- */
/*  SPICES                                                                     */
/* -------------------------------------------------------------------------- */

const spices: Category = {
  slug: 'spices',
  name: 'Spices',
  path: '/products/spices',
  menuDescription: 'Whole seeds, powders and pods sourced for buyers abroad.',
  shortDescription:
    'Indian spices sourced for international buyers, wholesalers, distributors and food businesses.',
  heroTitle: 'Indian Spices, Sourced for Global Buyers',
  heroLead:
    'Whole seeds, ground powders and aromatic pods — sourced from Indian growing regions and coordinated through to shipment.',
  intro: [
    'India supplies a large share of the spices traded worldwide, and each growing region brings its own character: seeds from the western states, chillies and turmeric from the south, pepper from the Western Ghats. Value Greens Impex works within that landscape to source against a buyer’s written specification rather than offering a fixed stock list.',
    'Every enquiry starts the same way. You tell us the product, the form, the quantity and the packing you need. We come back with sourcing options and a clear picture of what is realistic for your timeline — then coordinate the order through to shipment.',
  ],
  groups: [
    { id: 'all', label: 'All Spices' },
    { id: 'seeds', label: 'Seeds' },
    { id: 'ground', label: 'Powders' },
    { id: 'whole', label: 'Whole & Dried' },
  ],
  approach: [
    {
      title: 'Specification first',
      body: 'We work from the specification you provide — form, size, moisture, packing and labelling — so quotes and samples reflect what you actually need rather than a generic offer.',
    },
    {
      title: 'Region-aware sourcing',
      body: 'Spices are sourced from the growing regions suited to each product, and we tell you openly where an item is being sourced from.',
    },
    {
      title: 'Samples before volume',
      body: 'Where a buyer requires it, samples can be arranged for approval before an order is confirmed.',
    },
    {
      title: 'Packing to order',
      body: 'Packing is agreed in writing before dispatch — bag sizes, liners, palletisation and markings are all confirmed with you first.',
    },
  ],
  products: [
    {
      slug: 'cumin-seeds',
      name: 'Cumin Seeds',
      subtitle: 'Cuminum cyminum · Jeera',
      group: 'seeds',
      description:
        'Warm, earthy seed used across kitchens and spice blending worldwide. Available as whole seed or ground to a requested mesh.',
      notes: ['Whole seed or ground', 'Machine-cleaned and sorted to order', 'Bulk or retail packing'],
      tone: '#8C6239',
      toneAlt: '#C09A62',
      image: '/images/spices/cumin-seeds.webp',
      imageSmall: '/images/spices/cumin-seeds-sm.webp',
      imageAlt: 'Whole cumin seeds on a spoon',
      texture: 'seed',
    },
    {
      slug: 'coriander-seeds',
      name: 'Coriander Seeds',
      subtitle: 'Coriandrum sativum · Dhania',
      group: 'seeds',
      description:
        'Mild, citrus-toned seed with steady demand from blenders, grinders and food manufacturers.',
      notes: ['Whole or split', 'Ground to requested mesh', 'Bulk bags or drums'],
      tone: '#9C8A45',
      toneAlt: '#D2C079',
      image: '/images/spices/coriander-seeds.webp',
      imageSmall: '/images/spices/coriander-seeds-sm.webp',
      imageAlt: 'Whole coriander seeds spread on a dark surface',
      texture: 'seed',
    },
    {
      slug: 'fennel-seeds',
      name: 'Fennel Seeds',
      subtitle: 'Foeniculum vulgare · Saunf',
      group: 'seeds',
      description:
        'Sweet, aromatic green seed used in confectionery, blends, teas and after-meal preparations.',
      notes: ['Whole seed', 'Grade agreed per order', 'Retail or bulk packing'],
      tone: '#7E8F4E',
      toneAlt: '#B6C285',
      image: '/images/spices/fennel-seeds.webp',
      imageSmall: '/images/spices/fennel-seeds-sm.webp',
      imageAlt: 'Whole green fennel seeds',
      texture: 'seed',
    },
    {
      slug: 'fenugreek-seeds',
      name: 'Fenugreek Seeds',
      subtitle: 'Trigonella foenum-graecum · Methi',
      group: 'seeds',
      description:
        'Firm amber seed with a distinctive bitter-sweet profile, used in blends, pickling and food processing.',
      notes: ['Whole seed or powder', 'Cleaned and sorted', 'Bulk packing'],
      tone: '#B58A2B',
      toneAlt: '#E0BC6B',
      image: '/images/spices/fenugreek-seeds.webp',
      imageSmall: '/images/spices/fenugreek-seeds-sm.webp',
      imageAlt: 'Golden fenugreek seeds',
      texture: 'seed',
    },
    {
      slug: 'mustard-seeds',
      name: 'Mustard Seeds',
      subtitle: 'Brassica · Rai / Sarson',
      group: 'seeds',
      description:
        'Small round seed in black, brown or yellow, used in tempering, pickling, condiments and oil extraction.',
      notes: ['Black, brown or yellow', 'Whole seed', 'Bulk bags'],
      tone: '#6B5324',
      toneAlt: '#A98C42',
      image: '/images/spices/mustard-seeds.webp',
      imageSmall: '/images/spices/mustard-seeds-sm.webp',
      imageAlt: 'Brown mustard seeds',
      texture: 'seed',
    },
    {
      slug: 'turmeric',
      name: 'Turmeric',
      subtitle: 'Curcuma longa · Haldi',
      group: 'ground',
      description:
        'Golden rhizome supplied as whole fingers or as a finely ground powder for food, beverage and ingredient buyers.',
      notes: ['Fingers or powder', 'Ground to requested fineness', 'Bulk or retail packing'],
      tone: '#D08B10',
      toneAlt: '#F0BC4C',
      image: '/images/spices/turmeric.webp',
      imageSmall: '/images/spices/turmeric-sm.webp',
      imageAlt: 'Ground turmeric powder in bowls on a dark wooden surface',
      texture: 'powder',
    },
    {
      slug: 'red-chilli',
      name: 'Red Chilli',
      subtitle: 'Capsicum annuum · Mirch',
      group: 'whole',
      description:
        'Dried red chilli supplied whole, as flakes or as powder. Variety and heat profile are agreed per order.',
      notes: ['Whole, flakes or powder', 'Stemmed or with stem', 'Variety agreed per order'],
      tone: '#A72E22',
      toneAlt: '#D4593F',
      image: '/images/spices/red-chilli.webp',
      imageSmall: '/images/spices/red-chilli-sm.webp',
      imageWide: '/images/spices/red-chilli-lg.webp',
      imageAlt: 'Whole dried red chillies',
      texture: 'pod',
    },
    {
      slug: 'black-pepper',
      name: 'Black Pepper',
      subtitle: 'Piper nigrum · Kali Mirch',
      group: 'whole',
      description:
        'Sun-dried peppercorns from India’s pepper-growing belt, supplied whole or ground.',
      notes: ['Whole peppercorn or ground', 'Cleaned and graded to order', 'Bulk packing'],
      tone: '#3B3128',
      toneAlt: '#6E5E4C',
      image: '/images/spices/black-pepper.webp',
      imageSmall: '/images/spices/black-pepper-sm.webp',
      imageAlt: 'Whole black peppercorns, close up',
      texture: 'seed',
    },
    {
      slug: 'cardamom',
      name: 'Cardamom',
      subtitle: 'Elettaria cardamomum · Elaichi',
      group: 'whole',
      description:
        'Aromatic green pods used in confectionery, beverages, bakery and premium spice blending.',
      notes: ['Whole pods', 'Size agreed per order', 'Sealed packing available'],
      tone: '#6F8C4A',
      toneAlt: '#A8C27E',
      image: '/images/spices/cardamom.webp',
      imageSmall: '/images/spices/cardamom-sm.webp',
      imageAlt: 'Whole green cardamom pods',
      texture: 'pod',
    },
    {
      slug: 'cinnamon-cassia',
      name: 'Cinnamon & Cassia',
      subtitle: 'Cinnamomum · Dalchini',
      group: 'whole',
      description:
        'Bark quills and cut pieces for bakery, beverage and spice-blending buyers.',
      notes: ['Quills, cut or ground', 'Length agreed per order', 'Bulk cartons'],
      tone: '#8E5024',
      toneAlt: '#C07E48',
      image: '/images/spices/cinnamon-cassia.webp',
      imageSmall: '/images/spices/cinnamon-cassia-sm.webp',
      imageAlt: 'Cinnamon and cassia bark quills',
      texture: 'pod',
    },
    {
      slug: 'cloves',
      name: 'Cloves',
      subtitle: 'Syzygium aromaticum · Laung',
      group: 'whole',
      description:
        'Dried flower buds with a strong, warm aroma, used in food manufacturing and spice blends.',
      notes: ['Whole buds', 'Hand-sorted to order', 'Bulk or retail packing'],
      tone: '#5C3A22',
      toneAlt: '#8E6440',
      image: '/images/spices/cloves.webp',
      imageSmall: '/images/spices/cloves-sm.webp',
      imageAlt: 'Whole dried clove buds',
      texture: 'pod',
    },
    {
      slug: 'spice-powders',
      name: 'Spice Powders & Blends',
      subtitle: 'Ground single spices and masalas',
      group: 'ground',
      description:
        'Single-spice powders and blended masalas ground and packed to a buyer’s written recipe and mesh specification.',
      notes: ['Single spice or blend', 'Mesh to specification', 'Private-label packing on request'],
      tone: '#B2542A',
      toneAlt: '#DE8B51',
      image: '/images/spices/spice-powders.webp',
      imageSmall: '/images/spices/spice-powders-sm.webp',
      imageAlt: 'Assorted ground spice powders in small bowls',
      texture: 'powder',
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  GARMENTS                                                                   */
/* -------------------------------------------------------------------------- */

const garments: Category = {
  slug: 'garments',
  name: 'Garments',
  path: '/products/garments',
  menuDescription: 'Cotton apparel, ethnic wear and home textiles, sourced to spec.',
  shortDescription:
    'Garment and textile sourcing solutions for wholesale buyers, retailers and international businesses.',
  heroTitle: 'Garment & Textile Sourcing from India',
  heroLead:
    'Cotton apparel, ethnic wear and home textiles — sourced against your tech pack, size set and packing brief.',
  intro: [
    'India’s garment clusters each specialise: knitwear in one region, woven shirting in another, printed home textiles in a third. Value Greens Impex works across that base to match a buyer’s brief to the right kind of unit rather than pushing whatever happens to be available.',
    'Share your tech pack, size set, fabric preference and target quantity. We come back with sourcing options, sampling steps and a coordination plan through to shipment — in writing, so nothing depends on memory.',
  ],
  groups: [
    { id: 'all', label: 'All Garments' },
    { id: 'knit', label: 'Knitwear' },
    { id: 'woven', label: 'Woven' },
    { id: 'ethnic', label: 'Ethnic Wear' },
    { id: 'home', label: 'Home Textiles' },
  ],
  approach: [
    {
      title: 'Brief-led sourcing',
      body: 'Sourcing starts from your tech pack or reference sample — fabric, GSM, construction, sizing, trims and labelling are confirmed in writing before production is discussed.',
    },
    {
      title: 'Sampling before bulk',
      body: 'Where a buyer requires it, samples can be arranged for approval before an order moves to bulk.',
    },
    {
      title: 'Cluster matching',
      body: 'Different products suit different manufacturing clusters. We match your brief to the kind of unit that already makes that product well.',
    },
    {
      title: 'Packing to order',
      body: 'Folding, poly-bagging, hang-tags, carton marking and ratio packing are agreed with you before dispatch.',
    },
  ],
  products: [
    {
      slug: 'cotton-garments',
      name: 'Cotton Garments',
      subtitle: 'Woven and knitted cotton',
      group: 'woven',
      description:
        'Everyday cotton apparel for men, women and children, sourced against your fabric and construction brief.',
      notes: ['Fabric and GSM to specification', 'Size set confirmed before bulk', 'Buyer labelling'],
      tone: '#CFC4AC',
      toneAlt: '#EFE7D5',
      image: '/images/garments/cotton-garments.webp',
      imageSmall: '/images/garments/cotton-garments-sm.webp',
      imageAlt: 'Folded cotton fabrics in a row',
      texture: 'weave',
    },
    {
      slug: 't-shirts',
      name: 'T-Shirts',
      subtitle: 'Single jersey, pique, interlock',
      group: 'knit',
      description:
        'Knitted tees in single jersey, pique and interlock — plain, printed or embroidered to your artwork.',
      notes: ['GSM and knit to specification', 'Print or embroidery to artwork', 'Ratio packing'],
      tone: '#3C6E63',
      toneAlt: '#7BA79C',
      image: '/images/garments/t-shirts.webp',
      imageSmall: '/images/garments/t-shirts-sm.webp',
      imageAlt: 'Folded knitted garments in warm tones',
      texture: 'knit',
    },
    {
      slug: 'shirts',
      name: 'Shirts',
      subtitle: 'Woven shirting',
      group: 'woven',
      description:
        'Formal and casual shirting in cotton and cotton blends, with collar, cuff and placket details to your tech pack.',
      notes: ['Yarn-dyed, printed or solid', 'Collar and cuff to specification', 'Individual packing'],
      tone: '#4A6E93',
      toneAlt: '#90AFC9',
      image: '/images/garments/shirts.webp',
      imageSmall: '/images/garments/shirts-sm.webp',
      imageAlt: 'White cotton shirts on wooden hangers',
      texture: 'weave',
    },
    {
      slug: 'trousers',
      name: 'Trousers & Bottoms',
      subtitle: 'Woven bottomwear',
      group: 'woven',
      description:
        'Chinos, formal trousers and casual bottoms sourced against your fit block and fabric brief.',
      notes: ['Fit block confirmed by sample', 'Trims to specification', 'Size-ratio cartons'],
      tone: '#565243',
      toneAlt: '#8E8878',
      image: '/images/garments/trousers.webp',
      imageSmall: '/images/garments/trousers-sm.webp',
      imageAlt: 'Folded denim bottomwear, close up',
      texture: 'weave',
    },
    {
      slug: 'kurtis',
      name: 'Kurtis & Ethnic Wear',
      subtitle: 'Printed and embroidered',
      group: 'ethnic',
      description:
        'Kurtis, tunics and co-ord sets in printed, dyed and embroidered cotton and blended fabrics.',
      notes: ['Print and embroidery to artwork', 'Fabric to specification', 'Hang-tag and poly packing'],
      tone: '#7A4A5E',
      toneAlt: '#B08D9C',
      image: '/images/garments/kurtis.webp',
      imageSmall: '/images/garments/kurtis-sm.webp',
      imageAlt: 'Woman wearing an embroidered chikankari kurti',
      texture: 'drape',
    },
    {
      slug: 'sarees',
      name: 'Sarees & Drapes',
      subtitle: 'Traditional drape wear',
      group: 'ethnic',
      description:
        'Sarees and dupattas across everyday and occasion ranges, sourced by fabric, border and finish.',
      notes: ['Fabric and border to brief', 'Blouse piece optional', 'Boxed or poly packing'],
      tone: '#1F6B57',
      toneAlt: '#5FA491',
      image: '/images/garments/sarees.webp',
      imageSmall: '/images/garments/sarees-sm.webp',
      imageWide: '/images/garments/sarees-lg.webp',
      imageAlt: 'Blue Banarasi silk saree with woven detail',
      texture: 'drape',
    },
    {
      slug: 'home-textiles',
      name: 'Home Textiles',
      subtitle: 'Bed, bath and table linen',
      group: 'home',
      description:
        'Bed linen, towels, table linen and kitchen textiles in cotton and cotton blends.',
      notes: ['Count and GSM to specification', 'Size sets to your brief', 'Retail-ready packing'],
      tone: '#B08A5E',
      toneAlt: '#DCC29C',
      image: '/images/garments/home-textiles.webp',
      imageSmall: '/images/garments/home-textiles-sm.webp',
      imageAlt: 'Stack of folded cotton towels',
      texture: 'weave',
    },
    {
      slug: 'kidswear',
      name: 'Kidswear',
      subtitle: 'Knitted and woven',
      group: 'knit',
      description:
        'Children’s apparel in knitted and woven cotton, with age-graded sizing and trims confirmed to your brief.',
      notes: ['Age-graded size sets', 'Trims confirmed in writing', 'Ratio packing'],
      tone: '#C2703C',
      toneAlt: '#E6A876',
      image: '/images/garments/kidswear.webp',
      imageSmall: '/images/garments/kidswear-sm.webp',
      imageAlt: "Children's clothing on a wooden rack",
      texture: 'knit',
    },
  ],
};

/* -------------------------------------------------------------------------- */

export const CATEGORIES: Category[] = [spices, garments];

export const getCategory = (slug: CategorySlug): Category =>
  CATEGORIES.find((c) => c.slug === slug) as Category;

export const SPICES = spices;
export const GARMENTS = garments;
