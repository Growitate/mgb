import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
} from 'lucide-react';
import {
  BRAND_STORY,
  HOME_STATS,
  WHY_MGB_USPS,
} from '../data/site';
import { PROPERTIES, QUICK_CATEGORY_CHIPS } from '../data/properties';
import { HOME_SERVICES } from '../data/services';
import { Hero } from '../components/Hero';
import { TrustStrip } from '../components/TrustStrip';
import { SectionHeading } from '../components/SectionHeading';
import { PropertyCard } from '../components/PropertyCard';
import { ServiceCard } from '../components/ServiceCard';
import { StatCounter } from '../components/StatCounter';
import { CtaBanner } from '../components/CtaBanner';
import { BrandEmblem } from '../components/LogoMark';
import { SmartImage } from '../components/SmartImage';
import { PageTransition } from '../components/PageTransition';
import { SEO } from '../components/SEO';

const FEATURED_PROPERTIES = PROPERTIES.filter((p) => p.featured).slice(0, 4);

export function Home() {
  const carouselRef = useRef(null);
  const [activeUsp, setActiveUsp] = useState(WHY_MGB_USPS[0].id);

  const scrollCarousel = (direction) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 320);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleCarouselKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollCarousel('next');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollCarousel('prev');
    }
  };

  return (
    <PageTransition>
      <SEO
        title="MGB Realty | Premium Real Estate Consultancy in Goa"
        description="Explore exceptional residential plots, commercial plots, luxury villas, and apartments across Goa with MGB Realty. Local expertise, transparent guidance, and personalised service."
        path="/"
      />

      {/* 1. Hero (Split, Organic Curved Image Frame) */}
      <Hero />

      {/* 2. Trust Strip */}
      <TrustStrip />

      {/* 3. Featured Listings Carousel + Quick Category Chips */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Properties"
            title="Featured Listings"
            description="A handpicked selection of Goa plots, courtyard villas, and coastal estates curated for clarity, location strength, and lasting value."
            rightSlot={
              <div className="flex flex-wrap items-center gap-3">
                <Link to="/properties" className="btn-forest group">
                  <span>View All Properties</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollCarousel('prev')}
                    aria-label="Scroll featured listings left"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-950/15 bg-white text-forest-800 shadow-subtle transition-all hover:border-forest-950 hover:bg-forest-950 hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCarousel('next')}
                    aria-label="Scroll featured listings right"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-950/15 bg-white text-forest-800 shadow-subtle transition-all hover:border-forest-950 hover:bg-forest-950 hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            }
          />

          {/* Quick Category Filter Chips */}
          <div
            aria-label="Browse properties by category"
            className="mt-7 flex flex-wrap items-center gap-2.5"
          >
            {QUICK_CATEGORY_CHIPS.map((chip) => (
              <Link
                key={chip.label}
                to={chip.query ? `/properties?${chip.query}` : chip.to}
                className="inline-flex items-center gap-2 rounded-full border border-forest-950/12 bg-white px-4 py-2 text-xs font-semibold text-forest-800 shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500 hover:bg-forest-950 hover:text-ivory-50"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gold-500"
                  aria-hidden="true"
                />
                <span>{chip.label}</span>
              </Link>
            ))}
          </div>

          {/* Horizontal Carousel of 4 Featured Cards */}
          <div
            ref={carouselRef}
            tabIndex={0}
            onKeyDown={handleCarouselKeyDown}
            role="region"
            aria-label="Featured Goa properties carousel"
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-1 focus-visible:outline-gold-500"
          >
            {FEATURED_PROPERTIES.map((property) => (
              <div
                key={property.id}
                className="w-[90%] shrink-0 snap-start sm:w-[60%] lg:w-[47%]"
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Teaser Block (Angled Corner Photo + Copy + Vertical Hairline + Stats Column) */}
      <section className="pb-14 md:pb-24">
        <div className="container-site">
          <div className="rounded-[28px] border border-forest-950/[0.06] bg-white p-6 shadow-soft sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
              {/* Left Angled-Corner Interior Photo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative lg:col-span-5"
              >
                <div className="angled-corner-photo relative aspect-[4/3] w-full overflow-hidden shadow-soft">
                  <SmartImage
                    src="/images/about-interior.jpg"
                    alt="Sunlit luxury Goan villa living room with high teak ceiling and arched garden doors"
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Gold Corner Accent Line matching chamfer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 -z-10 h-28 w-28 rounded-3xl bg-ivory-100 ring-1 ring-gold-500/30"
                />
              </motion.div>

              {/* Center Editorial Copy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-4"
              >
                <span className="eyebrow-label inline-flex items-center gap-2 text-gold-700">
                  <span className="h-2 w-2 rounded-full bg-gold-500" />
                  About MGB Realty
                </span>
                <h2 className="section-heading mt-3 text-forest-800">
                  {BRAND_STORY.teaserHeading}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-ink-500">
                  {BRAND_STORY.teaserCopy}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {BRAND_STORY.teaserSecondary}
                </p>
                <div className="mt-7">
                  <Link to="/about" className="btn-forest group">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>

              {/* Right Stat Column Separated by Vertical Hairline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-forest-950/10 pt-8 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6 lg:grid-cols-1 lg:gap-8">
                  {HOME_STATS.map((stat, idx) => (
                    <div
                      key={stat.id}
                      className={
                        idx !== 0
                          ? 'border-t border-forest-950/10 pt-5 sm:border-t-0 sm:pt-0 lg:border-t lg:border-forest-950/10 lg:pt-7'
                          : ''
                      }
                    >
                      <StatCounter
                        value={stat.value}
                        suffix={stat.suffix}
                        textValue={stat.textValue}
                        label={stat.label}
                        isNumeric={stat.isNumeric}
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Services (Heading Block + 4 Equal Icon Cards) */}
      <section className="pb-14 md:pb-24">
        <div className="container-site">
          <div className="rounded-[28px] bg-ivory-100/85 px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
            <SectionHeading
              eyebrow="Our Services"
              title="More Than Just Properties"
              description="From discovering the right parcel or residence to financing, zoning checks, and seamless closing—every stage is supported under one roof."
              rightSlot={
                <Link to="/about#services" className="btn-forest group">
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              }
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HOME_SERVICES.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  icon={service.icon}
                  title={service.title}
                  tagline={service.tagline}
                  description={service.description}
                  enquiryTopic={service.enquiryTopic}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. "Why MGB" Dark Forest-950 Band (5 Numbered USPs with Gold Numerals) */}
      <section className="pb-10 md:pb-16">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-[28px] bg-forest-950 px-6 py-12 text-ivory-50 shadow-lifted sm:px-10 sm:py-16 lg:px-14">
            {/* Subtle Gold Ambient Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Heading Column */}
              <div className="lg:col-span-5">
                <SectionHeading
                  dark
                  eyebrow="Why MGB Realty"
                  title="Built for Buyers Who Value Clarity"
                  description="We combine five years of local Goa ground reality with disciplined curation—so every decision feels measured, transparent, and well-advised."
                />

                <div className="mt-8 flex items-center gap-4 rounded-2xl border border-gold-500/25 bg-forest-800/60 p-5">
                  <BrandEmblem
                    variant="light"
                    alt="MGB Realty crest"
                    className="h-14 w-auto shrink-0"
                  />
                  <div>
                    <p className="font-serif text-lg italic leading-relaxed text-gold-300">
                      “Discovering Home, Together”
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory-100/70">
                      Your Trust, Our Commitment — straightforward advisory across
                      North Goa, Panaji, and South Goa.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Interactive Numbered Accordion (01 - 05) */}
              <div className="lg:col-span-7">
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {WHY_MGB_USPS.map((item) => {
                    const isOpen = activeUsp === item.id;
                    return (
                      <div key={item.id} className="py-5">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveUsp((prev) =>
                              prev === item.id ? null : item.id
                            )
                          }
                          aria-expanded={isOpen}
                          aria-controls={`usp-panel-${item.id}`}
                          className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-gold-500"
                        >
                          <div className="flex items-baseline gap-5">
                            <span className="font-serif text-2xl font-semibold text-gold-500 sm:text-3xl">
                              {item.number}
                            </span>
                            <span
                              className={`font-serif text-xl font-medium transition-colors sm:text-2xl ${
                                isOpen ? 'text-gold-300' : 'text-ivory-50 hover:text-gold-300'
                              }`}
                            >
                              {item.title}
                            </span>
                          </div>

                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isOpen
                                ? 'border-gold-500 bg-gold-500 text-forest-950'
                                : 'border-white/20 text-gold-300'
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`usp-panel-${item.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="pl-11 pt-3.5 pr-4 sm:pl-14">
                                <p className="text-sm font-medium text-ivory-50/90">
                                  {item.shortDesc}
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-ivory-100/70">
                                  {item.detail}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final Gold-Gradient CTA Banner */}
      <CtaBanner />
    </PageTransition>
  );
}
