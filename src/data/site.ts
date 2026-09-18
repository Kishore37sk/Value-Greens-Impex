/**
 * Navigation map and reusable marketing copy.
 * Keep wording here factual — see CONTENT-TODO.md for items awaiting
 * confirmation from the business.
 */

export type NavItem = {
  label: string;
  path: string;
  children?: { label: string; path: string; description: string }[];
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Products',
    path: '/products',
    children: [
      {
        label: 'Spices',
        path: '/products/spices',
        description: 'Whole seeds, powders and pods sourced for buyers abroad.',
      },
      {
        label: 'Garments',
        path: '/products/garments',
        description: 'Cotton apparel, ethnic wear and home textiles, sourced to spec.',
      },
    ],
  },
  { label: 'Contact Us', path: '/contact' },
];

/* -------------------------------------------------------------------------- */
/*  Why work with us — capability statements only, no certifications claimed.  */
/* -------------------------------------------------------------------------- */

export type Benefit = { id: string; title: string; body: string; icon: string };

export const BENEFITS: Benefit[] = [
  {
    id: 'communication',
    title: 'Responsive communication',
    body: 'One named point of contact who answers on WhatsApp and email, works to your time zone where possible, and keeps enquiries moving rather than leaving them open.',
    icon: 'MessageSquare',
  },
  {
    id: 'sourcing',
    title: 'Specification-led sourcing',
    body: 'We source against your written brief — product, form, quantity, packing and labelling — instead of pushing a fixed stock list at you.',
    icon: 'Search',
  },
  {
    id: 'two-lines',
    title: 'Two focused product lines',
    body: 'Spices and garments only. A narrow catalogue means we know both categories properly rather than spreading thin across unrelated products.',
    icon: 'Layers',
  },
  {
    id: 'coordination',
    title: 'Buyer-side coordination',
    body: 'Sampling, order confirmation, packing instructions and dispatch updates are tracked in one place and confirmed with you in writing.',
    icon: 'ClipboardCheck',
  },
  {
    id: 'documentation',
    title: 'Export documentation support',
    body: 'We prepare and coordinate the shipping documents your order requires and work with your freight forwarder or ours, as you prefer.',
    icon: 'FileText',
  },
  {
    id: 'relationships',
    title: 'Built for repeat business',
    body: 'We would rather quote realistically and deliver than over-promise once. The aim is a supply relationship that runs season after season.',
    icon: 'Handshake',
  },
];

/* -------------------------------------------------------------------------- */
/*  Export process — the intended service workflow.                            */
/* -------------------------------------------------------------------------- */

export type ProcessStep = { number: string; title: string; body: string };

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Share your requirement',
    body: 'Send us the product, form, quantity, packing and destination port. A rough brief is enough to start — we will ask for whatever is missing.',
  },
  {
    number: '02',
    title: 'Product sourcing',
    body: 'We identify sourcing options that match your specification and come back with what is realistic for your quantity and timeline.',
  },
  {
    number: '03',
    title: 'Requirement confirmation',
    body: 'Specification, packing, labelling and commercial terms are confirmed in writing. Where samples are needed, they are arranged at this stage.',
  },
  {
    number: '04',
    title: 'Order coordination',
    body: 'Once the order is confirmed we coordinate preparation and packing against the agreed specification and keep you updated as it progresses.',
  },
  {
    number: '05',
    title: 'Export & shipment support',
    body: 'We prepare the required export documentation and coordinate dispatch with your freight forwarder or ours through to shipment.',
  },
];

/* -------------------------------------------------------------------------- */
/*  Values — About page                                                        */
/* -------------------------------------------------------------------------- */

export const VALUES = [
  {
    title: 'Say what is accurate',
    body: 'If something is not available at the quantity or timeline you need, we say so early. A clear "not this season" is worth more to a buyer than a vague yes.',
  },
  {
    title: 'Put it in writing',
    body: 'Specifications, packing and terms are confirmed in writing before an order moves forward, so both sides are working from the same document.',
  },
  {
    title: 'Answer quickly',
    body: 'International sourcing runs on response time. We aim to reply to enquiries the same working day wherever we can.',
  },
  {
    title: 'Stay in our lane',
    body: 'Spices and garments. We turn down enquiries outside those two categories rather than pretending to cover everything.',
  },
];
