/**
 * MGB Realty — Curated Goa Properties Catalog
 * =====================================================================
 * EDITABLE PLACEHOLDER DATA:
 * All prices, plot/built-up areas, specifications, and imagery below are
 * structured as clean placeholders so the MGB Realty team can update
 * inventory details quickly in a single file.
 *
 * Price convention: Always displayed in "Starting at ₹X" format across cards
 * and property detail drawers.
 * =====================================================================
 */

export const PROPERTY_TYPES = [
  'All',
  'Residential Plot',
  'Commercial Plot',
  'Mid-Segment Villa',
  'Luxury Villa',
  'Apartment',
];

export const QUICK_CATEGORY_CHIPS = [
  { label: 'Residential Plots', type: 'Residential Plot' },
  { label: 'Commercial Plots', type: 'Commercial Plot' },
  { label: 'Mid-Segment Villas', type: 'Mid-Segment Villa' },
  { label: 'Luxury Villas', type: 'Luxury Villa' },
  { label: 'Apartments', type: 'Apartment' },
];

export const PROPERTIES = [
  {
    id: 'alto-verde-plot',
    name: 'Alto Verde Residential Plot',
    type: 'Residential Plot',
    location: 'Assagao, North Goa',
    areaFilter: 'Assagao',
    status: 'For Sale',
    startingPrice: '₹85 L', // PLACEHOLDER — editable
    priceSortValue: 8500000,
    isPlot: true,
    featured: true,
    addedOrder: 10,
    specs: {
      area: '600 sq.m', // PLACEHOLDER — editable
      facing: 'East facing',
      zoning: 'Settlement zone',
    },
    description:
      'Set along a tranquil, tree-lined residential pocket of Assagao, this elevated east-facing settlement-zone parcel offers an ideal footprint for a bespoke Goan villa with generous garden space and natural privacy.',
    amenities: [
      'Settlement Zone (S1/S2)',
      'East-Facing Orientation',
      'Paved Approach Road',
      'Electricity & Water Nearby',
      'Quiet Residential Enclave',
      'Clear Title Ready for Verification',
    ],
    images: [
      {
        src: '/images/prop-plot-assagao.jpg',
        alt: 'Alto Verde Residential Plot surrounded by palms and laterite wall in Assagao, North Goa',
      },
      {
        src: '/images/gallery-plot-aerial.jpg',
        alt: 'Lush green North Goa residential neighbourhood aerial view near Assagao',
      },
      {
        src: '/images/about-courtyard.jpg',
        alt: 'Architectural inspiration of a tropical Goan laterite villa veranda',
      },
    ],
  },
  {
    id: 'palm-grove-plot',
    name: 'Palm Grove Plot',
    type: 'Residential Plot',
    location: 'Siolim, North Goa',
    areaFilter: 'Siolim',
    status: 'For Sale',
    startingPrice: '₹1.2 Cr', // PLACEHOLDER — editable
    priceSortValue: 12000000,
    isPlot: true,
    featured: false,
    addedOrder: 9,
    specs: {
      area: '800 sq.m', // PLACEHOLDER — editable
      facing: 'Road-facing',
      zoning: 'Settlement zone',
    },
    description:
      'A level, palm-framed residential land parcel in sought-after Siolim with direct village road access. Well suited for a spacious private residence or boutique twin-villa development with strong capital appreciation prospects.',
    amenities: [
      'Direct Road-Facing Access',
      'Level Terrain',
      'Mature Coconut Palms',
      'Close to Siolim Bridge & Beaches',
      'Peaceful Neighbourhood',
      'Documentation Support Included',
    ],
    images: [
      {
        src: '/images/prop-plot-siolim.jpg',
        alt: 'Palm Grove flat residential plot lined with coconut palms in Siolim, North Goa',
      },
      {
        src: '/images/gallery-plot-aerial.jpg',
        alt: 'Lush Siolim North Goa village surroundings and green canopy',
      },
      {
        src: '/images/prop-plot-assagao.jpg',
        alt: 'Sunlit tropical boundary greenery in North Goa',
      },
    ],
  },
  {
    id: 'highway-commercial-plot',
    name: 'Highway Commercial Plot',
    type: 'Commercial Plot',
    location: 'Porvorim, North Goa',
    areaFilter: 'Porvorim',
    status: 'For Sale',
    startingPrice: '₹2.4 Cr', // PLACEHOLDER — editable
    priceSortValue: 24000000,
    isPlot: true,
    featured: false,
    addedOrder: 8,
    specs: {
      area: '1,000 sq.m', // PLACEHOLDER — editable
      facing: 'Main road frontage',
      zoning: 'Commercial zone',
    },
    description:
      'High-visibility 1,000 sq.m commercial parcel strategically positioned along Porvorim’s prime arterial corridor connecting Panaji and North Goa. Ideal for showrooms, boutique hospitality, or flagship corporate offices.',
    amenities: [
      'Prime Main Road Frontage',
      'High Daily Visibility',
      'Commercial Zoning',
      '10 mins to Panaji City',
      'Strong Lease Yield Potential',
      'Clear Approach & Access',
    ],
    images: [
      {
        src: '/images/prop-plot-porvorim.jpg',
        alt: 'Highway Commercial Plot along palm-lined boulevard in Porvorim, North Goa',
      },
      {
        src: '/images/prop-plot-margao.jpg',
        alt: 'Commercial development potential surrounded by contemporary architecture',
      },
      {
        src: '/images/gallery-plot-aerial.jpg',
        alt: 'Strategic North Goa connectivity around Porvorim',
      },
    ],
  },
  {
    id: 'business-park-plot',
    name: 'Business Park Plot',
    type: 'Commercial Plot',
    location: 'Margao, South Goa',
    areaFilter: 'Margao',
    status: 'For Sale',
    startingPrice: '₹1.8 Cr', // PLACEHOLDER — editable
    priceSortValue: 18000000,
    isPlot: true,
    featured: false,
    addedOrder: 7,
    specs: {
      area: '750 sq.m', // PLACEHOLDER — editable
      facing: 'Wide access road',
      zoning: 'Commercial zone',
    },
    description:
      'Well-proportioned 750 sq.m commercial zone parcel in Margao’s growing business district. Offers seamless connectivity to South Goa’s commercial hub, railway junction, and arterial roads for long-term commercial utility.',
    amenities: [
      'Designated Commercial Zone',
      'South Goa Commercial Hub',
      'Wide Paved Access',
      'Level Cleared Parcel',
      'Suitable for Office / Retail Complex',
      'Transparent Zoning Records',
    ],
    images: [
      {
        src: '/images/prop-plot-margao.jpg',
        alt: 'Business Park commercial development plot in Margao, South Goa',
      },
      {
        src: '/images/prop-plot-porvorim.jpg',
        alt: 'Clean paved commercial boulevard and frontage',
      },
      {
        src: '/images/gallery-plot-aerial.jpg',
        alt: 'Goa landscape and surrounding infrastructure view',
      },
    ],
  },
  {
    id: 'casa-serena',
    name: 'Casa Serena',
    type: 'Mid-Segment Villa',
    location: 'Candolim, North Goa',
    areaFilter: 'Candolim',
    status: 'For Sale',
    startingPrice: '₹1.6 Cr', // PLACEHOLDER — editable
    priceSortValue: 16000000,
    isPlot: false,
    featured: false,
    addedOrder: 6,
    specs: {
      beds: 3,
      baths: 3,
      area: '2,200 sq.ft', // PLACEHOLDER — editable
      pool: false,
    },
    description:
      'A sunlit 3-bedroom coastal residence in Candolim blending crisp lime-plaster finishes, terracotta roof pitches, and private garden corners—just minutes from North Goa’s beaches, cafes, and everyday conveniences.',
    amenities: [
      '3 En-Suite Bedrooms',
      'Private Landscaped Garden',
      'Covered Car Parking',
      'Terracotta Pitched Roof',
      'Close to Candolim Beach',
      'Strong Holiday Rental Appeal',
    ],
    images: [
      {
        src: '/images/prop-villa-candolim.jpg',
        alt: 'Casa Serena contemporary Goan 3BHK villa in Candolim, North Goa',
      },
      {
        src: '/images/gallery-villa-living.jpg',
        alt: 'Sunlit open-plan living area inside a contemporary Goa villa',
      },
      {
        src: '/images/gallery-villa-bedroom.jpg',
        alt: 'Tranquil master bedroom suite overlooking tropical palms',
      },
    ],
  },
  {
    id: 'laterite-courtyard-villa',
    name: 'Laterite Courtyard Villa',
    type: 'Mid-Segment Villa',
    location: 'Saligao, North Goa',
    areaFilter: 'Saligao',
    status: 'For Sale',
    startingPrice: '₹1.9 Cr', // PLACEHOLDER — editable
    priceSortValue: 19000000,
    isPlot: false,
    featured: true,
    addedOrder: 5,
    specs: {
      beds: 3,
      baths: 3,
      area: '2,500 sq.ft', // PLACEHOLDER — editable
      pool: false,
    },
    description:
      'Thoughtfully designed around an open-to-sky tropical courtyard, this 3-bedroom Saligao home honours Goan laterite stone craftsmanship and timber louvers while delivering bright, airy modern living spaces.',
    amenities: [
      'Authentic Laterite Stone Facade',
      'Central Open-to-Sky Courtyard',
      'Natural Teak Louvered Windows',
      '2,500 sq.ft Generous Layout',
      'Serene Saligao Village Setting',
      'Private Parking & Storage',
    ],
    images: [
      {
        src: '/images/prop-villa-saligao.jpg',
        alt: 'Laterite Courtyard Villa crafted with red laterite stone in Saligao, North Goa',
      },
      {
        src: '/images/about-courtyard.jpg',
        alt: 'Shaded Goan courtyard veranda with tropical foliage and warm natural light',
      },
      {
        src: '/images/about-interior.jpg',
        alt: 'High-ceiling teak and lime-plaster villa living room opening to greenery',
      },
    ],
  },
  {
    id: 'the-monsoon-estate',
    name: 'The Monsoon Estate',
    type: 'Luxury Villa',
    location: 'Anjuna, North Goa',
    areaFilter: 'Anjuna',
    status: 'For Sale',
    startingPrice: '₹5.5 Cr', // PLACEHOLDER — editable
    priceSortValue: 55000000,
    isPlot: false,
    featured: true,
    addedOrder: 4,
    specs: {
      beds: 4,
      baths: 5,
      area: '4,200 sq.ft', // PLACEHOLDER — editable
      pool: true,
    },
    description:
      'An architectural 4-bedroom sanctuary in Anjuna featuring cantilevered timber eaves, a dark stone lap pool, and expansive glass pavilions that dissolve the boundary between luxury interiors and emerald Goan gardens.',
    amenities: [
      'Private Emerald Lap Pool',
      '4 Bedrooms & 5 Bathrooms',
      'Double-Height Living Pavilion',
      'Designer Modular Kitchen',
      'Staff Quarters & Utility Wing',
      'Landscaped Private Estate Lawn',
    ],
    images: [
      {
        src: '/images/prop-villa-anjuna.jpg',
        alt: 'The Monsoon Estate luxury 4BHK pool villa at twilight in Anjuna, North Goa',
      },
      {
        src: '/images/gallery-villa-living.jpg',
        alt: 'Expansive luxury living and dining pavilion opening onto pool terrace',
      },
      {
        src: '/images/gallery-villa-pool.jpg',
        alt: 'Honed natural stone swimming pool deck framed by frangipani trees',
      },
    ],
  },
  {
    id: 'azure-bay-villa',
    name: 'Azure Bay Villa',
    type: 'Luxury Villa',
    location: 'Vagator, North Goa',
    areaFilter: 'Vagator',
    status: 'For Sale',
    startingPrice: '₹7.2 Cr', // PLACEHOLDER — editable
    priceSortValue: 72000000,
    isPlot: false,
    featured: true,
    addedOrder: 3,
    specs: {
      beds: 5,
      baths: 5,
      area: '5,000 sq.ft', // PLACEHOLDER — editable
      pool: true,
    },
    description:
      'Perched on an elevated coastal ridge in Vagator, this 5-bedroom signature estate captures golden-hour horizons over sweeping palm valleys, anchored by an expansive limestone infinity pool and entertainment deck.',
    amenities: [
      'Horizon-Edge Infinity Pool',
      '5 En-Suite Bedrooms (5,000 sq.ft)',
      'Sunset Entertainment Terrace',
      'Private Landscaped Compound',
      'Full Power Backup & Security',
      'Turnkey Luxury Finishes',
    ],
    images: [
      {
        src: '/images/prop-villa-vagator.jpg',
        alt: 'Azure Bay Villa hilltop 5BHK infinity pool residence in Vagator, North Goa',
      },
      {
        src: '/images/gallery-villa-pool.jpg',
        alt: 'Private stone pool terrace with loungers and coastal foliage',
      },
      {
        src: '/images/gallery-villa-bedroom.jpg',
        alt: 'Serene master suite with teak ceiling and private balcony overlooking palms',
      },
    ],
  },
  {
    id: 'riverside-residences',
    name: 'Riverside Residences',
    type: 'Apartment',
    location: 'Panaji',
    areaFilter: 'Panaji',
    status: 'For Sale',
    startingPrice: '₹95 L', // PLACEHOLDER — editable
    priceSortValue: 9500000,
    isPlot: false,
    featured: false,
    addedOrder: 2,
    specs: {
      beds: 2,
      baths: 2,
      area: '1,150 sq.ft', // PLACEHOLDER — editable
      pool: false,
    },
    description:
      'Refined 2-bedroom contemporary residences in Panaji positioned close to the Mandovi riverfront, schools, dining, and business districts—combining effortless urban convenience with calm coastal ventilation.',
    amenities: [
      '2 Bedrooms · 2 Bathrooms',
      'Deep Glass Sit-Out Balcony',
      'Lift & Stilt Covered Parking',
      '24/7 Gated Security',
      'Prime Panaji Neighbourhood',
      'Bank Loan Approved Project',
    ],
    images: [
      {
        src: '/images/prop-apt-panaji.jpg',
        alt: 'Riverside Residences contemporary boutique apartment building in Panaji, Goa',
      },
      {
        src: '/images/gallery-apt-interior.jpg',
        alt: 'Bright modern living room with floor-to-ceiling balcony doors in Goa',
      },
      {
        src: '/images/gallery-villa-bedroom.jpg',
        alt: 'Well-lit bedroom with warm timber details and breezy drapery',
      },
    ],
  },
  {
    id: 'skyline-residency-3bhk',
    name: 'Skyline Residency 3BHK',
    type: 'Apartment',
    location: 'Dona Paula',
    areaFilter: 'Dona Paula',
    status: 'For Rent',
    statusNote: 'Post-sales rental',
    startingPrice: '₹55,000/mo', // PLACEHOLDER — editable
    priceSortValue: 55000,
    isPlot: false,
    featured: false,
    addedOrder: 1,
    specs: {
      beds: 3,
      baths: 3,
      area: '1,600 sq.ft', // PLACEHOLDER — editable
      pool: false,
    },
    description:
      'An airy, sea-breeze 3BHK residence available for long-term lease in prestigious Dona Paula. Offered through MGB Realty’s post-sales rental desk with verified upkeep, spacious balconies, and quiet neighbourhood charm.',
    amenities: [
      'Post-Sales Managed Rental',
      '3 Spacious Bedrooms · 3 Baths',
      'Panoramic Sea-Breeze Balcony',
      'Covered Dedicated Parking',
      'Gated Community with Security',
      '10 mins to Panaji & Miramar',
    ],
    images: [
      {
        src: '/images/prop-apt-donapaula.jpg',
        alt: 'Skyline Residency 3BHK modern coastal residence in Dona Paula, Goa',
      },
      {
        src: '/images/gallery-apt-interior.jpg',
        alt: 'Airy 3BHK Goa apartment living room opening onto palm and water views',
      },
      {
        src: '/images/about-interior.jpg',
        alt: 'Calm neutral-toned luxury interior finish',
      },
    ],
  },
];

export const LOCATIONS = ['All Locations', ...Array.from(new Set(PROPERTIES.map((p) => p.areaFilter)))];
