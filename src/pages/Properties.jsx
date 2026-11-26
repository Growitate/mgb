import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, RotateCcw, X } from 'lucide-react';
import { LOCATIONS, PROPERTIES, PROPERTY_TYPES } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { CtaBanner } from '../components/CtaBanner';
import { PageTransition } from '../components/PageTransition';
import { SEO } from '../components/SEO';

export function Properties({ isSaved, onToggleSave }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const paramType = searchParams.get('type');
  const paramLoc = searchParams.get('location');
  const activeType =
    paramType && PROPERTY_TYPES.includes(paramType) && paramType !== 'All'
      ? paramType
      : null;
  const activeLocation =
    paramLoc && LOCATIONS.includes(paramLoc) && paramLoc !== 'All Locations'
      ? paramLoc
      : null;

  const filteredProperties = useMemo(() => {
    const list = PROPERTIES.filter((item) => {
      if (activeType && item.type !== activeType) return false;
      if (activeLocation && item.areaFilter !== activeLocation) return false;
      return true;
    });

    return [...list].sort((a, b) => b.addedOrder - a.addedOrder);
  }, [activeType, activeLocation]);

  const handleClearUrlFilters = () => {
    setSearchParams({}, { replace: true });
  };

  return (
    <PageTransition>
      <SEO
        title="Properties in Goa | Plots, Villas & Apartments"
        description="Browse MGB Realty's curated listings across Goa: residential plots in Assagao & Siolim, commercial plots in Porvorim & Margao, villas in Candolim, Saligao, Anjuna & Vagator, and Panaji/Dona Paula apartments."
        path="/properties"
      />

      {/* Compact Page Hero */}
      <section className="pt-24 sm:pt-28">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-[28px] bg-forest-950 px-6 py-10 text-ivory-50 shadow-soft sm:px-10 sm:py-14 lg:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl"
            />
            <nav
              aria-label="Breadcrumb"
              className="relative z-10 flex items-center gap-2 text-xs font-semibold text-ivory-100/70"
            >
              <Link to="/" className="transition-colors hover:text-gold-300">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-gold-500" />
              <span className="text-gold-300">Properties</span>
            </nav>

            <div className="relative z-10 mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <h1 className="font-serif text-4xl font-semibold tracking-tight text-ivory-50 sm:text-5xl">
                  Properties in Goa
                </h1>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ivory-100/75 sm:text-[16px]">
                  Explore curated residential and commercial plots, characterful
                  Goan villas, and coastal residences across North Goa, Panaji,
                  and South Goa.
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold text-gold-300">
                <span className="rounded-full border border-gold-500/35 bg-forest-800/80 px-4 py-2">
                  All prices shown in indicative “Starting at” format
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Section */}
      <section className="py-10 md:py-14">
        <div className="container-site">
          {/* Show minimal dismissible pill only if navigated via a category/location link */}
          {(activeType || activeLocation) && (
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              {activeType && (
                <span className="inline-flex items-center rounded-full bg-forest-950 px-3.5 py-1.5 text-xs font-semibold text-gold-300">
                  {activeType}
                </span>
              )}
              {activeLocation && (
                <span className="inline-flex items-center rounded-full bg-forest-950 px-3.5 py-1.5 text-xs font-semibold text-gold-300">
                  {activeLocation}
                </span>
              )}
              <button
                type="button"
                onClick={handleClearUrlFilters}
                className="inline-flex items-center gap-1 rounded-full border border-forest-950/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-forest-800 transition-colors hover:bg-forest-950 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                <span>View all properties</span>
              </button>
            </div>
          )}

          {/* Properties Grid */}
          {filteredProperties.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    isSaved={isSaved(property.id)}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center rounded-[28px] border border-forest-950/10 bg-white px-6 py-16 text-center shadow-subtle"
            >
              <h2 className="font-serif text-2xl font-semibold text-forest-800">
                No matching properties found
              </h2>
              <button
                type="button"
                onClick={handleClearUrlFilters}
                className="btn-forest mt-6"
              >
                <RotateCcw className="h-4 w-4 text-gold-300" />
                <span>View all properties</span>
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Bottom Requirement CTA */}
      <CtaBanner
        eyebrow="Bespoke Sourcing"
        heading="Can't find what you're looking for?"
        description="Tell us your requirement—preferred Goa village, plot size, villa style, or budget—and we'll share suitable options directly."
        whatsappMessage="Hi MGB Realty, I have a specific property requirement in Goa and would like assistance shortlisting options."
      />
    </PageTransition>
  );
}
