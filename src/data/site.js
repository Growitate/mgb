// MGB Realty — Global Brand, Contact, Story, and Editorial Data
// Edit any text or contact info here to update across the entire website.

export const BRAND = {
  name: 'MGB Realty',
  tagline: 'Your Trust, Our Commitment.',
  pillars: 'PROPERTY • INVESTMENT • LIFESTYLE',
  pillarsInline: 'Property • Investment • Lifestyle',
  region: 'Goa',
  regionFull: 'Serving across Goa',
  phoneDisplay: '+91 96998 47716',
  phoneHref: 'tel:+919699847716',
  whatsappNumber: '919699847716',
  whatsappBase: 'https://wa.me/919699847716',
  email: 'Mgbrealtygoa@gmail.com',
  emailHref: 'mailto:Mgbrealtygoa@gmail.com',
  instagramUrl: 'https://www.instagram.com/mgbrealty',
  instagramHandle: '@mgbrealty',
  copyright: '© 2026 MGB Realty. All rights reserved.',
};

export function getWhatsAppUrl(message) {
  if (!message) return BRAND.whatsappBase;
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const TRUST_STRIP_ITEMS = [
  {
    id: 'curated',
    icon: 'Compass',
    label: 'Curated Inventory',
    sublabel: 'Selected plots, villas and investments',
  },
  {
    id: 'local',
    icon: 'MapPin',
    label: 'Local Market Knowledge',
    sublabel: "Goa's best locations",
  },
  {
    id: 'transparent',
    icon: 'ShieldCheck',
    label: 'Transparent Pricing & Zoning',
    sublabel: 'Clear documentation',
  },
  {
    id: 'personalised',
    icon: 'Handshake',
    label: 'Personalised Service',
    sublabel: 'Enquiry to transaction',
  },
];

export const HOME_STATS = [
  {
    id: 'years',
    value: 5,
    suffix: '+',
    label: 'Years in Real Estate',
    isNumeric: true,
  },
  {
    id: 'properties',
    value: 10,
    suffix: '+',
    label: 'Curated Properties',
    isNumeric: true,
  },
  {
    id: 'coverage',
    textValue: 'Goa-wide',
    label: 'Coverage',
    isNumeric: false,
  },
];

export const BRAND_STORY = {
  teaserHeading: 'Built on Experience. Driven by Trust.',
  teaserCopy:
    'With over five years of on-ground experience in Goa real estate, MGB Realty brings together verified land parcels, character-rich residences, and clear advisory tailored to each buyer and investor.',
  teaserSecondary:
    'Every recommendation is grounded in local zoning clarity, neighbourhood fundamentals, and long-term value rather than volume listings.',
  pullQuote:
    'Real estate is more than just buying and selling properties. It is about building relationships, understanding individual aspirations and creating lasting value.',
  paragraphs: [
    'MGB Realty was founded with a focused purpose: to make buying, renting, and investing in Goa real estate calm, transparent, and genuinely well-advised. Backed by more than five years of active experience across North Goa, Panaji, and South Goa, we work closely with homebuyers, second-home seekers, and investors looking for opportunities with sound fundamentals.',
    'Goa’s property landscape is uniquely nuanced—spanning settlement and commercial zoning, ancestral titles, village micro-markets, and evolving coastal regulations. Rather than overwhelming clients with unverified listings, we curate a considered portfolio of residential plots, commercial plots, mid-segment and luxury villas, and quality apartments.',
    'From initial requirement discovery and curated site visits to legal documentation coordination, home loan guidance, and post-sales rental assistance, MGB Realty stays accountable at every step of the journey.',
  ],
  mission: {
    title: 'Our Mission',
    body: 'To deliver transparent, well-researched, and personalised real estate consultancy across Goa—helping clients navigate location choices, zoning, documentation, and investment decisions with clarity and confidence.',
  },
  vision: {
    title: 'Our Vision',
    body: 'To be recognised as Goa’s most trusted boutique real estate advisory, known for curated properties, enduring client relationships, and ethical guidance that builds lasting value for generations.',
  },
};

export const WHY_MGB_USPS = [
  {
    number: '01',
    id: 'curated-inventory',
    icon: 'Layers',
    title: 'Curated Inventory',
    shortDesc: 'Every listing is handpicked for location strength, build quality, and clean title potential.',
    detail:
      'We focus on a selective portfolio of residential plots, commercial frontage parcels, villas, and residences rather than mass-market directories—saving your time and filtering out noise.',
  },
  {
    number: '02',
    id: 'local-knowledge',
    icon: 'Map',
    title: 'Local Market Knowledge',
    shortDesc: 'Deep familiarity with North Goa, Panaji, Dona Paula, and South Goa micro-markets.',
    detail:
      'From peaceful settlement lanes in Assagao and Saligao to high-visibility commercial corridors in Porvorim and Margao, our guidance reflects real street-level insight.',
  },
  {
    number: '03',
    id: 'transparency',
    icon: 'FileCheck2',
    title: 'Transparency',
    shortDesc: 'Straightforward conversations on pricing, zoning classifications, and due diligence.',
    detail:
      'No hidden surprises or inflated promises. We encourage clear verification of zoning, road access, Form I & XIV records, and transaction timelines right from the outset.',
  },
  {
    number: '04',
    id: 'personalised-service',
    icon: 'UserCheck',
    title: 'Personalised Service',
    shortDesc: 'Dedicated one-on-one consultancy from first enquiry through handover and beyond.',
    detail:
      'Whether you are buying a family home, acquiring a plot for custom development, or exploring post-sales rental management, your search is tailored directly to your goals.',
  },
  {
    number: '05',
    id: 'investment-perspective',
    icon: 'TrendingUp',
    title: 'Investment Perspective',
    shortDesc: 'Evaluating properties through capital appreciation, yield potential, and resale liquidity.',
    detail:
      'We look past surface aesthetics to assess infrastructure growth, neighbourhood demand, and long-term exit viability so every acquisition works hard for your future.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Enquiry',
    description:
      'Share your preferred property type, Goa location, budget, and timeline via WhatsApp, phone, or enquiry form.',
  },
  {
    step: '02',
    title: 'Shortlisting',
    description:
      'We curate a focused selection of suitable plots, villas, or apartments aligned with your objectives and zoning needs.',
  },
  {
    step: '03',
    title: 'Site Visit',
    description:
      'Experience shortlisted properties in person—or via live guided video walkthroughs if you are travelling or overseas.',
  },
  {
    step: '04',
    title: 'Documentation & Verification',
    description:
      'Structured support for title checks, zoning clarity, agreement review, and bank home loan coordination.',
  },
  {
    step: '05',
    title: 'Closing & Post-sale Support',
    description:
      'Smooth registration handover followed by optional post-sales rental assistance and ongoing local advisory.',
  },
];

export const GOA_MAP_PINS = [
  { name: 'Siolim', region: 'North Goa', x: 42, y: 15, countLabel: 'Residential Plots' },
  { name: 'Vagator', region: 'North Goa', x: 32, y: 21, countLabel: 'Luxury Villas' },
  { name: 'Assagao', region: 'North Goa', x: 48, y: 25, countLabel: 'Residential Plots' },
  { name: 'Anjuna', region: 'North Goa', x: 32, y: 32, countLabel: 'Luxury Villas' },
  { name: 'Saligao', region: 'North Goa', x: 46, y: 36, countLabel: 'Courtyard Villas' },
  { name: 'Candolim', region: 'North Goa', x: 34, y: 43, countLabel: 'Mid-Segment Villas' },
  { name: 'Porvorim', region: 'North Goa', x: 56, y: 44, countLabel: 'Commercial Plots' },
  { name: 'Panaji', region: 'Central Goa', x: 48, y: 55, countLabel: 'Apartments' },
  { name: 'Dona Paula', region: 'Central Goa', x: 37, y: 63, countLabel: 'Coastal Rentals' },
  { name: 'Margao', region: 'South Goa', x: 58, y: 75, countLabel: 'Commercial Plots' },
];
