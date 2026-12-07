import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BRAND } from '../data/site';

const LOCAL_BUSINESS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: BRAND.name,
  logo: BRAND.logoOriginal,
  image: BRAND.logoOriginal,
  description:
    'Goa-based boutique real estate consultancy specializing in curated residential plots, commercial plots, luxury villas, mid-segment villas, apartments, and investment advisory across Goa.',
  telephone: BRAND.phoneDisplay,
  email: BRAND.email,
  sameAs: [BRAND.instagramUrl],
  areaServed: {
    '@type': 'State',
    name: 'Goa',
    containedInPlace: {
      '@type': 'Country',
      name: 'India',
    },
  },
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Goa',
    addressCountry: 'IN',
  },
  slogan: BRAND.tagline,
  identifier: {
    '@type': 'PropertyValue',
    name: 'Goa RERA Registration Number',
    value: BRAND.reraNumber,
  },
};

export function SEO({ title, description, path = '/', image = '/images/hero-villa.jpg' }) {
  const fullTitle = title.includes(BRAND.name) ? title : `${title} | ${BRAND.name}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BRAND.name} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <link rel="canonical" href={path} />
      <script type="application/ld+json">
        {JSON.stringify(LOCAL_BUSINESS_JSON_LD)}
      </script>
    </Helmet>
  );
}
