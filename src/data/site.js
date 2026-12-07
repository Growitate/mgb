// MGB Realty — Global Brand, Contact, Story, and Editorial Data
// Edit any text or contact info here to update across the entire website.

export const BRAND = {
  name: 'MGB Realty',
  tagline: 'Your Trust, Our Commitment.',
  motto: '“Discovering Home, Together”',
  logoOriginal: '/626717f2-dad1-4fb0-b344-23bb8147d5df.webp',
  logoDark: '/images/logo-dark.webp',
  logoLight: '/images/logo-light.webp',
  logoEmblemDark: '/images/logo-emblem-dark.webp',
  logoEmblemLight: '/images/logo-emblem-light.webp',
  pillars: 'PROPERTY • INVESTMENT • LIFESTYLE',
  pillarsInline: 'Property • Investment • Lifestyle',
  region: 'Goa',
  regionFull: 'Serving across Goa',
  phoneDisplay: '+91 96998 47716',
  phoneHref: 'tel:+919699847716',
  whatsappNumber: '919699847716',
  whatsappBase: 'https://wa.me/919699847716',
  email: 'info@mgbrealtygoa.in',
  emailHref: 'mailto:info@mgbrealtygoa.in',
  instagramUrl: 'https://www.instagram.com/mgbrealty',
  instagramHandle: '@mgbrealty',
  reraNumber: 'AGGO04231250',
  reraDisplay: 'RERA Reg. No.: AGGO04231250',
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
    'At MGB Realty, we believe real estate is more than properties and transactions. It is about building relationships, earning trust and creating lasting value.',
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

export const CLIENT_TESTIMONIALS = [
  {
    id: 'atul-bhaskar',
    highlight: '“A highly reliable, genuine, and professional person who truly understands his work.”',
    paragraphs: [
      'I had a wonderful experience working with Mohammad while purchasing both a plot and an apartment in Goa. He is a highly reliable, genuine, and professional person who truly understands his work.',
      'His biggest strengths are his prompt responses, excellent communication, and in-depth knowledge of local areas and the property market. He is always approachable, transparent, and helpful throughout the process. He also has excellent professional contacts, including in the banking sector, which can be extremely useful if you require property financing.',
      'What I appreciated most was Mohammad’s genuine approach, commitment, and willingness to guide me at every step. I would definitely recommend him to anyone looking to buy property in Goa. A trustworthy person to work with.',
    ],
    author: 'Mr. Atul Bhaskar',
    initials: 'AB',
    meta: 'Noida / USA',
    context: 'Plot & Apartment Purchase in Goa',
  },
  {
    id: 'wasim-raza',
    highlight: '“The entire procedure has been smooth and hassle-free — from start till sale deed and mutation.”',
    paragraphs: [
      'Hello everyone. I am Wasim, and I’ll be sharing my experience of buying property in Goa. The entire procedure was done with the help of Gous from MGB Realty.',
      'So my experience has been amazing with Gous—he knows his job well, he’s a polite, soft-spoken person. He will not give you any false hope or any false promises. And he would be there with you from the starting till the end, till the completion of the sale deed and thereafter the procedures which follow, which includes the mutation and other things.',
      'So for me, yeah, he’s been of great help. And the entire procedure has been smooth and hassle-free. And I would strongly recommend him if in case you are planning to buy your property in Goa. Thank you.',
    ],
    author: 'Lt Cdr Wasim Raza',
    initials: 'WR',
    meta: 'MTD',
    context: 'Property Purchase in Goa',
  },
];

export const GOA_MAP_PINS = [
  { name: 'Siolim', region: 'North Goa', x: 43, y: 14, countLabel: 'Residential Plots' },
  { name: 'Vagator', region: 'North Goa', x: 31, y: 21, countLabel: 'Luxury Villas' },
  { name: 'Assagao', region: 'North Goa', x: 49, y: 25, countLabel: 'Residential Plots' },
  { name: 'Anjuna', region: 'North Goa', x: 31, y: 33, countLabel: 'Luxury Villas' },
  { name: 'Saligao', region: 'North Goa', x: 46, y: 38, countLabel: 'Courtyard Villas' },
  { name: 'Candolim', region: 'North Goa', x: 34, y: 46, countLabel: 'Mid-Segment Villas' },
  { name: 'Porvorim', region: 'North Goa', x: 57, y: 46, countLabel: 'Commercial Plots' },
  { name: 'Panaji', region: 'Central Goa', x: 46, y: 58, countLabel: 'Apartments' },
  { name: 'Dona Paula', region: 'Central Goa', x: 36, y: 67, countLabel: 'Coastal Rentals' },
  { name: 'Margao', region: 'South Goa', x: 58, y: 78, countLabel: 'Commercial Plots' },
];
