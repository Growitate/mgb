// MGB Realty — Services Data (Home 4-card overview & About 5-service detail)

export const HOME_SERVICES = [
  {
    id: 'property-sales',
    icon: 'Home',
    title: 'Property Sales',
    tagline: 'Find your perfect place.',
    description:
      'Curated residential plots, commercial parcels, villas, and apartments across Goa matched thoughtfully to your goals.',
    enquiryTopic: 'Buy',
  },
  {
    id: 'rentals',
    icon: 'KeyRound',
    title: 'Rentals',
    tagline: 'Rent with ease.',
    description:
      'Seamless long-term and post-sales rental support connecting verified tenants with well-maintained Goa residences.',
    enquiryTopic: 'Rent',
  },
  {
    id: 'investment-consultancy',
    icon: 'LineChart',
    title: 'Investment Consultancy',
    tagline: 'Grow your wealth.',
    description:
      'Data-grounded advice on emerging Goa micro-markets, commercial frontage, yield potential, and long-term appreciation.',
    enquiryTopic: 'Invest',
  },
  {
    id: 'loan-documentation',
    icon: 'FileCheck',
    title: 'Home Loan & Documentation Support',
    tagline: 'Close with confidence.',
    description:
      'End-to-end assistance with bank financing coordination, zoning clarity, title review, and registration workflows.',
    enquiryTopic: 'Loan Assistance',
  },
];

export const DETAILED_SERVICES = [
  {
    id: 'property-sales',
    icon: 'Home',
    title: 'Property Sales',
    summary:
      'Guided acquisition of verified residential plots, commercial plots, mid-segment and luxury villas, and quality apartments across North and South Goa.',
    enquiryTopic: 'Buy',
  },
  {
    id: 'rentals',
    icon: 'KeyRound',
    title: 'Rentals',
    summary:
      'Thoughtful residential leasing and post-sales rental support designed to protect owner assets while giving tenants a smooth move-in experience.',
    enquiryTopic: 'Rent',
  },
  {
    id: 'investment-consultancy',
    icon: 'LineChart',
    title: 'Investment Consultancy',
    summary:
      'Objective evaluation of land parcels and income-generating homes in Goa based on infrastructure trends, zoning strength, and exit liquidity.',
    enquiryTopic: 'Invest',
  },
  {
    id: 'home-loan-assistance',
    icon: 'Landmark',
    title: 'Home Loan Assistance',
    summary:
      'Coordinating documentation and connecting you with leading banks and housing finance partners to streamline approvals and disbursement.',
    enquiryTopic: 'Loan Assistance',
  },
  {
    id: 'property-documentation-support',
    icon: 'FileSignature',
    title: 'Property Documentation Support',
    summary:
      'Structured coordination for Form I & XIV verification, zoning checks, sale agreements, and sub-registrar formalities so every transaction closes cleanly.',
    enquiryTopic: 'Documentation',
  },
];

export const FOOTER_SERVICE_LINKS = [
  { label: 'Property Sales', to: '/contact?interest=Buy' },
  { label: 'Rentals', to: '/contact?interest=Rent' },
  { label: 'Investment Consultancy', to: '/contact?interest=Invest' },
  { label: 'Home Loan Assistance', to: '/contact?interest=Loan+Assistance' },
  { label: 'Documentation Support', to: '/contact?interest=Documentation' },
];
