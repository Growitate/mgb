import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Home, ShieldCheck } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/site';
import { SmartImage } from './SmartImage';
import { WhatsAppIcon } from './LogoMark';

export function Hero() {
  const talkUrl = getWhatsAppUrl(
    'Hi MGB Realty, I would like to explore property and investment opportunities in Goa.'
  );

  return (
    <section className="relative flex w-full flex-col overflow-hidden bg-ivory-50 lg:min-h-[min(860px,92vh)] lg:flex-row lg:items-center">
      {/* Subtle warm ivory ambient glow on left canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-[420px] w-[420px] rounded-full bg-ivory-100/90 blur-3xl"
      />

      {/* Desktop Full-Bleed Right Property Photograph spanning top-to-bottom & right edge */}
      <div className="relative hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%] xl:w-[60%]">
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 100%)', opacity: 0.45 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full overflow-hidden"
        >
          <motion.div
            initial={{ scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            <SmartImage
              src="/images/hero-villa.jpg"
              alt="Luxury Goa villa with illuminated infinity pool and tropical palms at dusk"
              eager
              wrapperClassName="h-full w-full"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>

          {/* Subtle top & bottom atmospheric vignette for navbar & floating card legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-950/20 via-transparent to-forest-950/50"
          />

          {/* Sweeping Organic Single-Arc Curve seamlessly blending Ivory Canvas into the Photo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 900"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 -left-px h-full w-56 xl:w-64"
          >
            {/* Soft layered translucent accent veil echoing the arc */}
            <path
              d="M0 0H316C230 120 176 296 158 512C144 668 112 798 52 900H0V0Z"
              fill="#FAF8F2"
              fillOpacity="0.34"
            />
            {/* Primary crisp sweeping ivory-50 organic curve */}
            <path
              d="M0 0H286C200 122 148 296 130 510C116 664 82 796 18 900H0V0Z"
              fill="#FAF8F2"
            />
          </svg>

          {/* Floating Glass Card anchored cleanly in the bottom-right */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-8 right-8 xl:bottom-10 xl:right-12"
          >
            <div className="inline-flex items-center gap-3 rounded-2xl border border-gold-300/35 bg-forest-950/72 px-5 py-3.5 text-ivory-50 shadow-lifted backdrop-blur-md">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500/20 ring-1 ring-gold-500/50"
                aria-hidden="true"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gold-500" />
              </span>
              <div>
                <p className="text-sm font-bold tracking-[0.06em] text-ivory-50">
                  {BRAND.pillarsInline}
                </p>
                <p className="text-[11px] text-gold-300/90">
                  Curated Goa Advisory · MGB Realty
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Foreground Content Aligned to Site Grid */}
      <div className="container-site relative z-10 pt-28 pb-10 sm:pt-32 sm:pb-12 lg:py-32">
        <div className="max-w-xl lg:max-w-[44%] xl:max-w-[43%]">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-gold-500/35 bg-white/85 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-forest-800 shadow-subtle backdrop-blur-sm">
              <span
                className="h-2 w-2 rounded-full bg-gold-500"
                aria-hidden="true"
              />
              Premium Real Estate · Goa
            </span>
          </motion.div>

          {/* Hero H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hero-heading mt-6 text-forest-800"
          >
            <span className="block">Find Your Place.</span>
            <span className="mt-1 block font-serif italic bg-gradient-to-r from-[#8E6919] via-[#B48A2D] to-[#C9A24B] bg-clip-text text-transparent">
              Build Your Future.
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-[16px] leading-[1.68] text-ink-500 sm:text-[17px]"
          >
            Explore exceptional properties and promising investment opportunities
            across Goa, backed by local expertise, transparent guidance and
            personalised service.
          </motion.p>

          {/* Primary Gold CTA + Ghost WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link to="/properties" className="btn-gold group">
              <span>Explore Properties</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <a
              href={talkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light group"
            >
              <WhatsAppIcon className="h-4 w-4 text-forest-600 transition-colors group-hover:text-gold-300" />
              <span>Talk to Us</span>
            </a>
          </motion.div>

          {/* Truthful Trust Line under CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex items-center gap-4 border-t border-forest-950/10 pt-6"
          >
            <div className="flex -space-x-2.5" aria-hidden="true">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ivory-50 bg-forest-950 text-gold-300 shadow-sm">
                <Home className="h-4 w-4" />
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ivory-50 bg-forest-800 text-gold-300 shadow-sm">
                <Compass className="h-4 w-4" />
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ivory-50 bg-gold-500 text-forest-950 shadow-sm">
                <ShieldCheck className="h-4 w-4" />
              </span>
            </div>

            <div>
              <p className="text-sm font-bold text-forest-800">
                5+ years in Goa real estate
              </p>
              <p className="text-xs text-ink-500">
                North Goa · Panaji · South Goa
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile & Tablet Full-Bleed Edge-to-Edge Property Visual */}
      <div className="relative h-[360px] w-full overflow-hidden sm:h-[440px] lg:hidden">
        <SmartImage
          src="/images/hero-villa.jpg"
          alt="Luxury Goa villa with illuminated infinity pool and tropical palms at dusk"
          eager
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent"
        />
        {/* Gentle top organic ivory wave seamlessly connecting text area to full-bleed photo */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -top-px h-10 w-full text-ivory-50 sm:h-14"
        >
          <path
            d="M0 0H1440V18C1120 76 420 78 0 16V0Z"
            fill="currentColor"
          />
        </svg>

        <div className="absolute bottom-5 left-4 right-4 sm:left-6 sm:right-auto">
          <div className="inline-flex items-center gap-3 rounded-2xl border border-gold-300/35 bg-forest-950/75 px-4 py-3 text-ivory-50 shadow-lifted backdrop-blur-md">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500/20 ring-1 ring-gold-500/50"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-gold-500" />
            </span>
            <div>
              <p className="text-xs font-bold tracking-[0.06em] text-ivory-50">
                {BRAND.pillarsInline}
              </p>
              <p className="text-[11px] text-gold-300/90">
                Curated Goa Advisory · MGB Realty
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle hairline bottom boundary before TrustStrip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-forest-950/[0.08]"
      />
    </section>
  );
}
