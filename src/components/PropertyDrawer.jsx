import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bath,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  MapPin,
  Maximize2,
  PhoneCall,
  ShieldCheck,
  Waves,
  X,
} from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/site';
import { SmartImage } from './SmartImage';
import { WhatsAppIcon } from './LogoMark';

export function PropertyDrawer({
  property,
  onClose,
  isSaved = false,
  onToggleSave,
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackError, setCallbackError] = useState('');
  const [callbackSent, setCallbackSent] = useState(false);

  // Reset internal state whenever selected property changes
  useEffect(() => {
    setActiveImage(0);
    setCallbackOpen(false);
    setCallbackSent(false);
    setCallbackError('');
  }, [property?.id]);

  // Keyboard navigation (Escape to close, Arrows for gallery) + Body scroll lock
  useEffect(() => {
    if (!property) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setActiveImage((idx) => (idx + 1) % property.images.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveImage((idx) =>
          idx === 0 ? property.images.length - 1 : idx - 1
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [property, onClose]);

  const handleCallbackSubmit = (e) => {
    e.preventDefault();
    if (!callbackName.trim() || callbackPhone.trim().length < 8) {
      setCallbackError('Please enter your name and a valid phone number.');
      return;
    }
    setCallbackError('');
    const msg = `Hi MGB Realty, please call me back regarding ${property.name} (${property.location}). Name: ${callbackName.trim()}, Phone: ${callbackPhone.trim()}.`;
    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    setCallbackSent(true);
  };

  return (
    <AnimatePresence>
      {property && (
        <motion.div
          key="property-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-forest-950/60 backdrop-blur-sm"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="property-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col bg-ivory-50 shadow-2xl"
          >
            {/* Top Sticky Header */}
            <div className="flex items-center justify-between border-b border-forest-950/10 bg-white px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                    property.status === 'For Rent'
                      ? 'bg-forest-950 text-gold-300'
                      : 'bg-gold-500 text-forest-950'
                  }`}
                >
                  {property.status}
                </span>
                <span className="text-xs font-semibold text-ink-500">
                  {property.type}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onClick={() => onToggleSave?.(property.id)}
                  aria-label={isSaved ? 'Remove from saved' : 'Save property'}
                  aria-pressed={isSaved}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                    isSaved
                      ? 'border-gold-500/50 bg-forest-950 text-gold-500'
                      : 'border-forest-950/12 bg-ivory-50 text-forest-800 hover:bg-ivory-100'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isSaved ? 'fill-gold-500' : ''}`}
                  />
                </motion.button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close property details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest-950/12 bg-ivory-50 text-forest-950 transition-colors hover:bg-forest-950 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {/* Main Gallery + 3 Thumbnails */}
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-ivory-100 shadow-subtle">
                  <SmartImage
                    key={property.images[activeImage]?.src}
                    src={property.images[activeImage]?.src}
                    alt={property.images[activeImage]?.alt || property.name}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                    eager
                  />

                  {property.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImage((idx) =>
                            idx === 0 ? property.images.length - 1 : idx - 1
                          )
                        }
                        aria-label="Previous photo"
                        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest-950/70 text-white backdrop-blur-sm transition hover:bg-forest-950"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImage(
                            (idx) => (idx + 1) % property.images.length
                          )
                        }
                        aria-label="Next photo"
                        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest-950/70 text-white backdrop-blur-sm transition hover:bg-forest-950"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* 3 Thumbnail Strip */}
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {property.images.map((img, idx) => (
                    <button
                      key={`${property.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      aria-label={`View photo ${idx + 1} of ${property.name}`}
                      className={`relative aspect-[16/10] overflow-hidden rounded-2xl border-2 transition-all ${
                        activeImage === idx
                          ? 'border-gold-500 shadow-sm'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <SmartImage
                        src={img.src}
                        alt={img.alt}
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Title + Price Header */}
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-[22px] bg-white p-5 shadow-subtle sm:flex-row sm:items-center">
                <div>
                  <h2
                    id="property-drawer-title"
                    className="font-serif text-2xl font-semibold text-forest-800 sm:text-3xl"
                  >
                    {property.name}
                  </h2>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink-500">
                    <MapPin className="h-4 w-4 text-gold-700" />
                    <span>{property.location}</span>
                    {property.statusNote && (
                      <span className="ml-1 rounded-full bg-ivory-100 px-2.5 py-0.5 text-xs font-semibold text-forest-800">
                        {property.statusNote}
                      </span>
                    )}
                  </p>
                </div>

                <div className="rounded-2xl bg-ivory-100 px-4 py-3 sm:text-right">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
                    Starting at
                  </span>
                  <span className="mt-0.5 block font-serif text-2xl font-bold text-forest-950">
                    {property.startingPrice}
                  </span>
                </div>
              </div>

              {/* Key Specifications Grid */}
              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-700">
                  Key Specifications
                </h3>
                {property.isPlot ? (
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-white p-4 shadow-subtle">
                      <Maximize2 className="h-4 w-4 text-forest-600" />
                      <p className="mt-2 text-xs text-ink-500">Plot Area</p>
                      <p className="font-semibold text-forest-800">
                        {property.specs.area}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-subtle">
                      <Compass className="h-4 w-4 text-forest-600" />
                      <p className="mt-2 text-xs text-ink-500">Orientation / Access</p>
                      <p className="font-semibold text-forest-800">
                        {property.specs.facing}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-subtle">
                      <ShieldCheck className="h-4 w-4 text-forest-600" />
                      <p className="mt-2 text-xs text-ink-500">Zoning</p>
                      <p className="font-semibold text-forest-800">
                        {property.specs.zoning}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-2xl bg-white p-4 shadow-subtle">
                      <BedDouble className="h-4 w-4 text-forest-600" />
                      <p className="mt-2 text-xs text-ink-500">Bedrooms</p>
                      <p className="font-semibold text-forest-800">
                        {property.specs.beds} Beds
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-subtle">
                      <Bath className="h-4 w-4 text-forest-600" />
                      <p className="mt-2 text-xs text-ink-500">Bathrooms</p>
                      <p className="font-semibold text-forest-800">
                        {property.specs.baths} Baths
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-subtle">
                      <Maximize2 className="h-4 w-4 text-forest-600" />
                      <p className="mt-2 text-xs text-ink-500">Built-up Area</p>
                      <p className="font-semibold text-forest-800">
                        {property.specs.area}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-subtle">
                      <Waves className="h-4 w-4 text-forest-600" />
                      <p className="mt-2 text-xs text-ink-500">Pool</p>
                      <p className="font-semibold text-forest-800">
                        {property.specs.pool ? 'Private Pool' : 'N/A'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-700">
                  Overview
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-900">
                  {property.description}
                </p>
              </div>

              {/* Amenities Chip List */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-700">
                  Highlights & Amenities
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="inline-flex items-center gap-1.5 rounded-full border border-forest-950/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-forest-800"
                    >
                      <Check className="h-3.5 w-3.5 text-gold-700" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Optional Inline Callback Form */}
              <AnimatePresence>
                {callbackOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 rounded-[22px] border border-gold-500/35 bg-white p-5 shadow-subtle">
                      {callbackSent ? (
                        <div className="flex items-start gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-950 text-gold-300">
                            <Check className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="font-semibold text-forest-800">
                              Callback Request Prepared
                            </p>
                            <p className="mt-1 text-xs text-ink-500">
                              We’ve opened WhatsApp with your callback details. You
                              can also reach us directly at{' '}
                              <a
                                href={BRAND.phoneHref}
                                className="font-semibold text-forest-600 underline"
                              >
                                {BRAND.phoneDisplay}
                              </a>
                              .
                            </p>
                          </div>
                        </div>
                      ) : (
                        <form onSubmit={handleCallbackSubmit} className="space-y-3">
                          <p className="text-sm font-bold text-forest-800">
                            Request a Callback for {property.name}
                          </p>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <input
                              type="text"
                              value={callbackName}
                              onChange={(e) => setCallbackName(e.target.value)}
                              placeholder="Your Name"
                              aria-label="Your Name"
                              className="rounded-[14px] border border-forest-950/15 bg-ivory-50 px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500/70 focus:border-forest-600 focus:outline-none"
                            />
                            <input
                              type="tel"
                              value={callbackPhone}
                              onChange={(e) => setCallbackPhone(e.target.value)}
                              placeholder="Phone / WhatsApp Number"
                              aria-label="Phone or WhatsApp Number"
                              className="rounded-[14px] border border-forest-950/15 bg-ivory-50 px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500/70 focus:border-forest-600 focus:outline-none"
                            />
                          </div>
                          {callbackError && (
                            <p className="text-xs font-medium text-red-700">
                              {callbackError}
                            </p>
                          )}
                          <div className="flex items-center justify-end gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setCallbackOpen(false)}
                              className="rounded-full px-4 py-2 text-xs font-semibold text-ink-500 hover:text-forest-800"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="btn-forest !px-5 !py-2.5 text-xs"
                            >
                              Send Callback Request
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Indicative Note */}
              <p className="mt-6 text-[11px] leading-relaxed text-ink-500">
                *Prices, dimensions, and availability are indicative and subject
                to change. Photographs are for representational purposes.
              </p>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="border-t border-forest-950/10 bg-white px-5 py-4 sm:px-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={getWhatsAppUrl(
                    `Hi MGB Realty, I'm interested in ${property.name}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full justify-center"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setCallbackOpen((v) => !v)}
                  className="btn-forest w-full justify-center"
                >
                  <PhoneCall className="h-4 w-4 text-gold-300" />
                  <span>Request Callback</span>
                </button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
