import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Compass,
  MapPin,
  Maximize2,
  ShieldCheck,
  Waves,
} from 'lucide-react';
import { getWhatsAppUrl } from '../data/site';
import { SmartImage } from './SmartImage';
import { WhatsAppIcon } from './LogoMark';

export function PropertyCard({ property }) {
  const isRent = property.status === 'For Rent';
  const whatsappUrl = getWhatsAppUrl(
    `Hi MGB Realty, I'm interested in ${property.name} (${property.location}).`
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[24px] border border-forest-950/[0.06] bg-white shadow-subtle transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lifted"
    >
      {/* Top Image Container — Pure white background, natural full-bleed uncropped fit */}
      <div className="relative w-full overflow-hidden bg-white">
        <SmartImage
          src={property.images[0]?.src}
          alt={property.images[0]?.alt || property.name}
          wrapperClassName="w-full bg-white"
          className="block h-auto w-full object-contain bg-white"
        />

        {/* Status Pill Top Left */}
        <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-sm ${
              isRent
                ? 'bg-forest-950 text-gold-300 ring-1 ring-gold-500/40'
                : 'bg-gold-500 text-forest-950'
            }`}
          >
            {property.status}
          </span>
          {property.statusNote && (
            <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-forest-800 backdrop-blur-sm">
              {property.statusNote}
            </span>
          )}
        </div>

        {/* Property Type Chip Bottom Left */}
        <span className="absolute bottom-3.5 left-3.5 z-10 rounded-full bg-forest-950/75 px-3 py-1 text-[11px] font-semibold tracking-wide text-ivory-50 backdrop-blur-md">
          {property.type}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          {/* Name + Location Left | Starting At Price Top Right */}
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-serif text-xl font-semibold leading-snug text-forest-800 transition-colors group-hover:text-forest-600 sm:text-2xl">
                {property.name}
              </h3>
              <p className="mt-1.5 flex items-start gap-1.5 text-sm leading-snug text-ink-500">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700" />
                <span>{property.location}</span>
              </p>
            </div>

            <div className="shrink-0 text-right">
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-ink-500">
                {property.priceLabel || 'Starting at'}
              </span>
              <span className="mt-0.5 block font-sans text-lg font-extrabold tracking-tight text-forest-950">
                {property.startingPrice}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5">
          {/* Hairline Divider */}
          <div className="border-t border-forest-950/10 pt-4">
            {/* Spec Row with Icons */}
            {property.isPlot ? (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-ink-500">
                {property.specs.area && (
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize2 className="h-3.5 w-3.5 text-forest-600" />
                    <span>{property.specs.area}</span>
                  </span>
                )}
                {property.specs.facing && (
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5 text-forest-600" />
                    <span>{property.specs.facing}</span>
                  </span>
                )}
                {property.specs.zoning && (
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-forest-600" />
                    <span>{property.specs.zoning}</span>
                  </span>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-ink-500">
                {(property.specs.bhk || property.specs.beds) && (
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble className="h-3.5 w-3.5 text-forest-600" />
                    <span>
                      {property.specs.bhk || `${property.specs.beds} Beds`}
                    </span>
                  </span>
                )}
                {property.specs.baths && (
                  <span className="inline-flex items-center gap-1.5">
                    <Bath className="h-3.5 w-3.5 text-forest-600" />
                    <span>{property.specs.baths} Baths</span>
                  </span>
                )}
                {property.specs.area && (
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize2 className="h-3.5 w-3.5 text-forest-600" />
                    <span>{property.specs.area}</span>
                  </span>
                )}
                {property.specs.plotArea && (
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5 text-forest-600" />
                    <span>Plot {property.specs.plotArea}</span>
                  </span>
                )}
                {property.specs.pool && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-ivory-100 px-2 py-0.5 text-[11px] font-semibold text-forest-800">
                    <Waves className="h-3 w-3 text-forest-600" />
                    <span>Pool</span>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Direct WhatsApp "Inquire Now" CTA */}
          <div className="mt-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Inquire now about ${property.name} on WhatsApp`}
              className="btn-forest w-full justify-center !py-3 text-xs sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-gold-300" />
              <span>Inquire Now</span>
              <ArrowRight className="h-4 w-4 text-gold-300 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
