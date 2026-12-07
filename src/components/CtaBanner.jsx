import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/site';
import { WhatsAppIcon } from './LogoMark';

export function CtaBanner({
  eyebrow = 'Begin Your Goa Journey',
  heading = 'Ready to find your place in Goa?',
  description = 'Speak directly with our advisory desk for curated listings, private site visits, zoning clarity, and investment guidance.',
  whatsappMessage = 'Hi MGB Realty, I am ready to discuss property opportunities in Goa.',
}) {
  return (
    <section className="py-10 md:py-16">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] px-6 py-12 shadow-soft sm:px-12 sm:py-16"
          style={{
            background:
              'linear-gradient(125deg, #C9A24B 0%, #D9BC73 52%, #E3C98A 100%)',
          }}
        >
          {/* Decorative subtle geometric arches */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 260"
            fill="none"
            className="pointer-events-none absolute -right-12 -top-10 h-72 w-96 opacity-15"
          >
            <circle cx="240" cy="130" r="115" stroke="#0A2219" strokeWidth="1.5" />
            <circle cx="240" cy="130" r="78" stroke="#0A2219" strokeWidth="1.5" />
            <path d="M125 255V130C125 66 176 15 240 15" stroke="#0A2219" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="eyebrow-label inline-flex items-center gap-2 text-forest-950/85">
                <span className="h-2 w-2 rounded-full bg-forest-950" />
                {eyebrow}
              </span>
              <h2 className="section-heading mt-3 text-forest-950">
                {heading}
              </h2>
              <p className="mt-3.5 max-w-xl text-[16px] leading-relaxed text-forest-950/85">
                {description}
              </p>
            </div>

            <div className="flex w-full flex-col items-stretch gap-3 xs:w-auto xs:flex-row xs:flex-wrap xs:items-center xs:gap-3.5">
              <a
                href={getWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-forest group justify-center"
              >
                <WhatsAppIcon className="h-4 w-4 text-gold-300" />
                <span>WhatsApp Us</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-forest-950/35 bg-forest-950/5 px-6 py-3.5 text-sm font-bold text-forest-950 transition-all duration-300 hover:-translate-y-0.5 hover:border-forest-950 hover:bg-forest-950 hover:text-white"
              >
                <Phone className="h-4 w-4" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
