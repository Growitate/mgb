import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Compass,
  FileCheck2,
  Layers,
  Map,
  Target,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import {
  BRAND_STORY,
  PROCESS_STEPS,
  WHY_MGB_USPS,
} from '../data/site';
import { DETAILED_SERVICES } from '../data/services';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { CtaBanner } from '../components/CtaBanner';
import { SmartImage } from '../components/SmartImage';
import { PageTransition } from '../components/PageTransition';
import { SEO } from '../components/SEO';

const USP_ICON_MAP = {
  Layers,
  Map,
  FileCheck2,
  UserCheck,
  TrendingUp,
};

export function About() {
  return (
    <PageTransition>
      <SEO
        title="About MGB Realty | Goa Real Estate Consultancy"
        description="Learn about MGB Realty's 5+ years in Goa real estate, our mission and vision, transparent advisory process, and full-suite property, rental, home loan, and documentation services."
        path="/about"
      />

      {/* 1. Compact Framed Page Hero */}
      <section className="pt-24 sm:pt-28">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-[28px] border border-forest-950/[0.06] bg-white px-6 py-12 shadow-soft sm:px-10 sm:py-16 lg:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-ivory-100 blur-3xl"
            />
            <nav
              aria-label="Breadcrumb"
              className="relative z-10 flex items-center gap-2 text-xs font-semibold text-ink-500"
            >
              <Link to="/" className="transition-colors hover:text-forest-800">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-gold-700" />
              <span className="text-forest-800">About</span>
            </nav>

            <div className="relative z-10 mt-5 max-w-4xl">
              <span className="eyebrow-label inline-flex items-center gap-2 text-gold-700">
                <span className="h-2 w-2 rounded-full bg-gold-500" />
                About MGB Realty
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] text-forest-800 sm:text-5xl lg:text-[56px]">
                Built on Experience. Driven by Trust.{' '}
                <span className="italic bg-gradient-to-r from-[#8E6919] via-[#B48A2D] to-[#C9A24B] bg-clip-text text-transparent">
                  Focused on Your Future.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink-500 sm:text-[17px]">
                A Goa-based real estate consultancy dedicated to clear guidance,
                curated inventory, and long-term client relationships across
                residential, luxury, and commercial segments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story (2 Columns: Editorial Copy + Pull Quote | Curved Mask Image + "5+ Years" Badge) */}
      <section className="section-pad">
        <div className="container-site">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Editorial Copy + Pull Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <span className="eyebrow-label inline-flex items-center gap-2 text-gold-700">
                <span className="h-2 w-2 rounded-full bg-gold-500" />
                Our Story
              </span>
              <h2 className="section-heading mt-3 text-forest-800">
                Rooted in Goa. Guided by Relationships.
              </h2>

              <blockquote className="my-7 border-l-[3px] border-gold-500 bg-ivory-100/75 py-5 pl-6 pr-5 rounded-r-2xl">
                <p className="font-serif text-xl italic leading-relaxed text-forest-800 sm:text-2xl">
                  “{BRAND_STORY.pullQuote}”
                </p>
              </blockquote>

              <div className="space-y-4 text-[16px] leading-[1.7] text-ink-500">
                {BRAND_STORY.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Curved Mask Image + Floating "5+ Years" Badge */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-[28px] rounded-tl-[110px] rounded-br-[88px] shadow-lifted">
                <SmartImage
                  src="/images/about-courtyard.jpg"
                  alt="Portuguese-Goan laterite courtyard veranda with lush tropical foliage"
                  wrapperClassName="aspect-[4/5] w-full"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent"
                />
              </div>

              {/* Floating 5+ Years Badge */}
              <div className="absolute -bottom-5 left-4 sm:left-6">
                <div className="flex items-center gap-3.5 rounded-2xl border border-gold-500/40 bg-forest-950 px-5 py-4 text-ivory-50 shadow-lifted">
                  <span className="font-serif text-3xl font-bold text-gold-300">
                    5+
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-300">
                      Years
                    </p>
                    <p className="mt-0.5 text-xs text-ivory-100/80">
                      Goa Real Estate Advisory
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision Cards */}
      <section className="pb-14 md:pb-24">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Mission Card (forest-800, white text, gold icon) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col justify-between rounded-[24px] bg-forest-800 p-8 text-ivory-50 shadow-soft sm:p-10"
            >
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-950/70 text-gold-500 ring-1 ring-gold-500/40">
                  <Target className="h-6 w-6" />
                </span>
                <p className="eyebrow-label mt-6 text-gold-300">Purpose</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                  {BRAND_STORY.mission.title}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-ivory-100/85">
                  {BRAND_STORY.mission.body}
                </p>
              </div>
              <div className="mt-8 h-px w-20 bg-gold-500/60" aria-hidden="true" />
            </motion.div>

            {/* Vision Card (ivory-100, dark text, gold icon) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex flex-col justify-between rounded-[24px] border border-forest-950/[0.06] bg-ivory-100 p-8 text-forest-800 shadow-subtle sm:p-10"
            >
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-950 text-gold-500 ring-1 ring-gold-500/35">
                  <Compass className="h-6 w-6" />
                </span>
                <p className="eyebrow-label mt-6 text-gold-700">Direction</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-800">
                  {BRAND_STORY.vision.title}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-ink-500">
                  {BRAND_STORY.vision.body}
                </p>
              </div>
              <div className="mt-8 h-px w-20 bg-gold-500" aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Why MGB — 5-Card USP Grid */}
      <section className="pb-14 md:pb-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why MGB Realty"
            title="Five Pillars of Our Advisory"
            description="Every client engagement is built on five practical commitments that protect your capital and simplify every decision."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {WHY_MGB_USPS.map((usp, index) => {
              const Icon = USP_ICON_MAP[usp.icon] || Layers;
              // Clean balanced 6-column bento: first 3 cards span 2 cols each, last 2 span 3 cols each on desktop
              const desktopSpan = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <motion.div
                  key={usp.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className={`rounded-[24px] border border-forest-950/[0.06] bg-white p-7 shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:shadow-soft ${desktopSpan}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ivory-100 text-forest-600 ring-1 ring-gold-500/25">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-serif text-xl font-semibold text-gold-700">
                      {usp.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-forest-800">
                    {usp.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-500">
                    {usp.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Services in Detail (5 Services) */}
      <section id="services" className="pb-14 md:pb-24 scroll-mt-24">
        <div className="container-site">
          <div className="rounded-[28px] bg-ivory-100/85 px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
            <SectionHeading
              eyebrow="End-to-End Consultancy"
              title="Services in Detail"
              description="Whether acquiring land, purchasing a home, leasing post-possession, or finalising loans and documentation—we guide every step."
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {DETAILED_SERVICES.map((service, index) => (
                <div
                  key={service.id}
                  className={index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
                >
                  <ServiceCard
                    icon={service.icon}
                    title={service.title}
                    description={service.summary}
                    enquiryTopic={service.enquiryTopic}
                    index={index}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Animated Process Timeline */}
      <section className="pb-12 md:pb-20">
        <div className="container-site">
          <div className="rounded-[28px] bg-forest-950 px-6 py-12 text-ivory-50 shadow-lifted sm:px-10 sm:py-16 lg:px-14">
            <SectionHeading
              dark
              eyebrow="How We Work"
              title="A Clear Five-Step Journey"
              description="Structured, unhurried milestones from your first conversation to confident possession and post-sale support."
            />

            <div className="relative mt-12">
              {/* Desktop Horizontal Gold Line */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute left-6 right-6 top-6 hidden h-[2px] origin-left bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500/40 lg:block"
              />

              {/* Mobile Vertical Gold Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-6 top-6 w-[2px] bg-gradient-to-b from-gold-500 via-gold-300/60 to-gold-500/20 lg:hidden"
              />

              <ol className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-6">
                {PROCESS_STEPS.map((item, idx) => (
                  <motion.li
                    key={item.step}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="relative flex items-start gap-5 lg:flex-col lg:gap-5"
                  >
                    {/* Gold Node */}
                    <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-500 font-serif text-base font-bold text-forest-950 shadow-gold ring-4 ring-forest-950">
                      {item.step}
                    </span>

                    <div className="pt-1 lg:pt-0">
                      <h3 className="font-serif text-xl font-semibold text-ivory-50">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ivory-100/75">
                        {item.description}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA Banner */}
      <CtaBanner
        eyebrow="Work With MGB Realty"
        heading="Looking for trusted guidance in Goa?"
        description="Start a conversation with our team—whether you are exploring your first Goa home, evaluating land, or planning an investment."
      />
    </PageTransition>
  );
}
