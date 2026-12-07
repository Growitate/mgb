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
  'Apartment',
  'Luxury Villa',
  'Residential Plot',
  'Commercial Plot',
];

export const QUICK_CATEGORY_CHIPS = [
  { label: 'Apartments', to: '/properties?type=Apartment' },
  { label: 'Luxury Villas', to: '/properties?type=Luxury%20Villa' },
  { label: 'Residential Plots', to: '/properties?type=Residential%20Plot' },
  { label: 'Commercial Plots', to: '/properties?type=Commercial%20Plot' },
  { label: 'Rentals', to: '/properties?status=For%20Rent' },
];

export const PROPERTIES = [
  {
    id: 'kadamba-plateau-2bhk',
    name: 'Kadamba Plateau — 2BHK',
    type: 'Apartment',
    location: 'Kadamba Plateau, Goa',
    areaFilter: 'Kadamba Plateau',
    status: 'For Sale',
    startingPrice: '₹1.05 Cr',
    priceSortValue: 10500000,
    isPlot: false,
    featured: true,
    addedOrder: 10,
    specs: {
      bhk: '2 BHK',
      beds: 2,
      area: '1,300 sq.ft',
      pool: false,
    },
    description:
      'Spacious 1,300 sq.ft contemporary 2BHK residence at Kadamba Plateau featuring warm architectural facade lighting, expansive full-height windows, private balconies, and covered stilt parking with seamless connectivity to Panaji.',
    amenities: [
      '2 BHK Configuration',
      '1,300 sq.ft Super Area',
      'Covered Stilt Parking',
      'Private Balconies',
      'Prime Kadamba Plateau Location',
      'Easy Panaji Connectivity',
    ],
    images: [
      {
        src: '/images/prop-1-kadamba-plateau.webp',
        alt: 'Contemporary 2BHK residential elevation at Kadamba Plateau, Goa',
      },
    ],
  },
  {
    id: 'nerul-resort-luxury-living',
    name: 'Resort-Style Luxury Living',
    type: 'Apartment',
    location: 'Nerul, North Goa',
    areaFilter: 'Nerul',
    status: 'For Sale',
    startingPrice: '₹1.60 Cr',
    priceSortValue: 16000000,
    isPlot: false,
    featured: true,
    addedOrder: 9,
    specs: {
      area: '1,200 sq.ft',
      pool: true,
    },
    description:
      'Boutique resort-style luxury residences nestled amid lush tropical palms in Nerul, North Goa, featuring landscaped curved balconies, terracotta architectural accents, a central courtyard pool, and rooftop sun decks.',
    amenities: [
      '1,200 sq.ft Luxury Layout',
      'Resort-Style Courtyard Pool',
      'Landscaped Terraces & Sun Decks',
      'Gated Tropical Enclave',
      'Prime Nerul, North Goa Address',
      'Strong Lifestyle & Rental Appeal',
    ],
    images: [
      {
        src: '/images/prop-2-nerul-resort-living.webp',
        alt: 'Aerial view of Resort-Style Luxury Living residences with pools and tropical greenery in Nerul, Goa',
      },
    ],
  },
  {
    id: 'villa-at-anjuna',
    name: 'Villa at Anjuna',
    type: 'Luxury Villa',
    location: 'Anjuna, North Goa',
    areaFilter: 'Anjuna',
    status: 'For Sale',
    priceLabel: 'Price',
    startingPrice: 'On Request',
    priceSortValue: 50000000,
    isPlot: false,
    featured: true,
    addedOrder: 8,
    specs: {
      area: '3,150 sq.ft',
      plotArea: '332 sq.m',
      carpetArea: '2,323 sq.ft',
      pool: true,
    },
    description:
      'Signature laterite-stone luxury villa in Anjuna set amid towering coconut palms with double-height glazing, a private swimming pool, and expansive landscaped garden lawns (Super Built-Up: 3,150 sq.ft · Carpet: 2,323 sq.ft · Plot: 332 sq.m).',
    amenities: [
      'Super Built-Up Area: 3,150 sq.ft',
      'Carpet Area: 2,323 sq.ft',
      'Plot Area: 332 sq.m',
      'Garden Area (with pool): 2,206 sq.ft',
      'Garden Area (without pool): 1,912 sq.ft',
      'Private Swimming Pool',
    ],
    images: [
      {
        src: '/images/prop-3-villa-16.webp',
        alt: 'Villa at Anjuna crafted in warm laterite stone with private pool and palm-shaded lawn in North Goa',
      },
    ],
  },
  {
    id: 'kadamba-plateau-1-2-3-bhk',
    name: 'Kadamba Plateau — 1, 2 & 3 BHK',
    type: 'Apartment',
    location: 'Kadamba Plateau, North Goa',
    areaFilter: 'Kadamba Plateau',
    status: 'For Sale',
    startingPrice: '₹99 L',
    priceSortValue: 9900000,
    isPlot: false,
    featured: true,
    addedOrder: 7,
    specs: {
      bhk: '1, 2 & 3 BHK',
      area: '850 sq.ft onwards',
      pool: false,
    },
    description:
      'Hillside Indo-Portuguese inspired 1, 2 & 3 BHK residences at Kadamba Plateau, North Goa with arched sit-out balconies and panoramic sunset views across emerald hills and river backwaters.',
    amenities: [
      '1, 2 & 3 BHK Configurations',
      '850 sq.ft Onwards',
      'Panoramic Valley & River Views',
      'Indo-Portuguese Architectural Facade',
      'Arched Private Balconies',
      'Prime Kadamba Plateau Location',
    ],
    images: [
      {
        src: '/images/prop-4-kadamba-plateau-bhks.webp',
        alt: 'Indo-Portuguese hillside 1, 2 and 3 BHK residences at Kadamba Plateau overlooking green Goa valleys at sunset',
      },
    ],
  },
  {
    id: 'plots-at-satarda',
    name: 'Plots at Satarda',
    type: 'Residential Plot',
    location: 'Satarda, Maharashtra',
    areaFilter: 'Satarda',
    status: 'For Sale',
    startingPrice: '₹65 L',
    priceSortValue: 6500000,
    isPlot: true,
    imageFit: 'contain',
    featured: false,
    addedOrder: 6,
    specs: {
      area: '2,900 sq.ft',
      facing: '9m wide roads',
      zoning: 'Gated plotted layout',
    },
    description:
      'Master-planned gated residential plot enclave at Satarda (Goa–Maharashtra border belt) with 9m wide internal roads and lifestyle amenities including clubhouse, swimming pool, badminton court, jogging track, and yoga pods.',
    amenities: [
      '2,900 sq.ft Plot Size',
      '9m Wide Internal Roads',
      'Clubhouse & Swimming Pool',
      'Badminton Court & Jogging Track',
      'Kids Play Area & Senior Citizen Garden',
      'Yoga Ashram & Yoga Pods',
    ],
    images: [
      {
        src: '/images/prop-5-satarda-plots.webp',
        alt: 'Master layout plan of gated residential plots at Satarda, Maharashtra with clubhouse and amenities',
      },
    ],
  },
  {
    id: 'villas-at-guirim',
    name: 'Villas at Guirim',
    type: 'Luxury Villa',
    location: 'Guirim, North Goa',
    areaFilter: 'Guirim',
    status: 'For Sale',
    startingPrice: '₹3.99 Cr',
    priceSortValue: 39900000,
    isPlot: false,
    featured: false,
    addedOrder: 5,
    specs: {
      area: '3,150 sq.ft',
      pool: true,
    },
    description:
      'Indo-Portuguese inspired luxury villas in Guirim, North Goa featuring classic terracotta pitched roofs, arched French windows, wrought-iron balconies, timber sun decks, and private plunge pools.',
    amenities: [
      '3,150 sq.ft Villa Layout',
      'Private Plunge Pool & Deck',
      'Indo-Portuguese Architecture',
      'Arched Windows & Balconies',
      'Gated Villa Community',
      'Prime Guirim, North Goa Location',
    ],
    images: [
      {
        src: '/images/prop-6-guirim-villas.webp',
        alt: 'Indo-Portuguese luxury villas with terracotta roofs and private plunge pools in Guirim, North Goa',
      },
    ],
  },
  {
    id: 'ranghvi-estate-sanad-plots',
    name: 'Ranghvi Estate (1, 2, 3) — Sanad Plots',
    type: 'Residential Plot',
    location: 'Dabolim, Chicolna & Chicalim, South Goa',
    areaFilter: 'Dabolim',
    status: 'For Sale',
    startingPrice: '₹1.20 Cr',
    priceSortValue: 12000000,
    isPlot: true,
    featured: false,
    addedOrder: 4,
    specs: {
      area: '2,500 sq.ft',
      facing: 'Non-gated · Subdivided',
      zoning: 'Sanad Plots',
    },
    description:
      'Subdivided, non-gated Sanad residential plots at Ranghvi Estate (1, 2, 3) across Dabolim, Chicolna, and Chicalim in South Goa—offering clear title readiness and strategic airport and coastal connectivity.',
    amenities: [
      '2,500 sq.ft Subdivided Plots',
      'Approved Sanad Plots',
      'Non-Gated Independent Access',
      'Ranghvi Estate (1, 2, 3)',
      'Dabolim · Chicolna · Chicalim',
      'Prime South Goa Connectivity',
    ],
    images: [
      {
        src: '/images/prop-plot-siolim.jpg',
        alt: 'Subdivided non-gated Sanad residential plot surrounded by coconut palms in South Goa',
      },
      {
        src: '/images/gallery-plot-aerial.jpg',
        alt: 'Lush South Goa residential surroundings near Dabolim and Chicalim',
      },
    ],
  },
  {
    id: 'north-goa-corridor-plots',
    name: 'Plots at North Goa',
    type: 'Residential Plot',
    location: 'Merces · Chimbel · Bambolim · Kadamba Plateau',
    areaFilter: 'Merces / Bambolim',
    status: 'For Sale',
    startingPrice: '₹1.20 Cr',
    priceSortValue: 12000000,
    isPlot: true,
    featured: false,
    addedOrder: 3,
    specs: {
      area: '2,500 sq.ft',
      facing: 'Road access',
      zoning: 'Settlement Plots',
    },
    description:
      'Well-connected 2,500 sq.ft residential plots across Merces, Chimbel, Bambolim, and Kadamba Plateau in North Goa—offering rapid access to Panaji, GMC Bambolim, and North Goa’s primary residential hubs.',
    amenities: [
      '2,500 sq.ft Plot Area',
      'Merces · Chimbel · Bambolim · Kadamba Plateau',
      'Prime Panaji-Adjacent Belt',
      'Paved Approach Road Access',
      'Ideal for Custom Villa or Investment',
      'Full Documentation Advisory',
    ],
    images: [
      {
        src: '/images/prop-plot-assagao.jpg',
        alt: 'Sunlit residential plot bordered by Goan laterite stone and palms in North Goa',
      },
      {
        src: '/images/gallery-plot-aerial.jpg',
        alt: 'Green hillside residential belt across North Goa',
      },
    ],
  },
  {
    id: 'rental-villas-apartments-goa',
    name: 'Rental Villas & Apartments',
    type: 'Luxury Villa',
    location: 'North Goa & South Goa',
    areaFilter: 'North & South Goa',
    status: 'For Rent',
    statusNote: 'Villas & Apartments',
    priceLabel: 'Rentals',
    startingPrice: 'On Request',
    priceSortValue: 75000,
    isPlot: false,
    featured: false,
    addedOrder: 2,
    specs: {
      bhk: 'Villas & 1–4 BHK',
      area: 'North & South Goa',
      pool: true,
    },
    description:
      'Curated furnished villas and contemporary apartments available for rent across prime pockets of both North Goa and South Goa—ideal for long-term stays, corporate leases, and coastal living.',
    amenities: [
      'Furnished Villas & Apartments',
      'North Goa & South Goa Locations',
      '1, 2, 3 & 4 BHK Options',
      'Gated Communities & Private Villas',
      'Verified Lease Documentation',
      'Dedicated Rental Assistance',
    ],
    images: [
      {
        src: '/images/prop-villa-anjuna.jpg',
        alt: 'Luxury furnished pool villa available for rent in Goa',
      },
      {
        src: '/images/prop-apt-donapaula.jpg',
        alt: 'Contemporary coastal apartment residence available for rent across North and South Goa',
      },
    ],
  },
  {
    id: 'commercial-plot-inventory',
    name: 'Commercial Plot Inventory',
    type: 'Commercial Plot',
    location: 'North Goa & South Goa',
    areaFilter: 'North & South Goa',
    status: 'For Sale',
    priceLabel: 'Price',
    startingPrice: 'On Request',
    priceSortValue: 20000000,
    isPlot: true,
    featured: false,
    addedOrder: 1,
    specs: {
      facing: 'Main road & highway frontage',
      zoning: 'Commercial Zone',
    },
    description:
      'Curated commercial plot inventory across strategic arterial corridors and business hubs in North Goa and South Goa—suited for showrooms, retail complexes, hospitality ventures, and long-term commercial investment.',
    amenities: [
      'Commercial Zone Parcels',
      'Prime Highway & Road Frontage',
      'North Goa & South Goa Options',
      'Multiple Plot Sizes Available',
      'High Visibility & Connectivity',
      'Clear Zoning & Title Verification',
    ],
    images: [
      {
        src: '/images/prop-plot-porvorim.jpg',
        alt: 'Prime corner commercial plot with wide boulevard frontage in Goa',
      },
      {
        src: '/images/prop-plot-margao.jpg',
        alt: 'Cleared commercial development parcel along paved commercial road in Goa',
      },
    ],
  },
];

export const LOCATIONS = ['All Locations', ...Array.from(new Set(PROPERTIES.map((p) => p.areaFilter)))];
