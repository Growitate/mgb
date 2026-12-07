import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BRAND, NAV_LINKS, getWhatsAppUrl } from '../data/site';
import { FOOTER_SERVICE_LINKS } from '../data/services';
import { LogoMark } from './LogoMark';

export function Footer() {
  const [quickNote, setQuickNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleQuickEnquire = (e) => {
    e.preventDefault();
    const trimmed = quickNote.trim();
    const message = trimmed
      ? `Hi MGB Realty, I'm enquiring about: ${trimmed}`
      : 'Hi MGB Realty, I would like to enquire about properties in Goa.';

    const url = getWhatsAppUrl(message);
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = url;
    }
    setSubmitted(true);
    setQuickNote('');
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <footer className="px-3 pb-6 pt-8 sm:px-5 lg:px-6">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] bg-forest-950 text-ivory-50 shadow-lifted">
        {/* Subtle Gold Radial Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl"
        />

        {/* Faint Goan Villa & Palm Skyline Line-Art Silhouette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 260"
          fill="none"
          preserveAspectRatio="xMidYMax slice"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-[0.075] sm:h-56"
        >
          {/* Horizon Line */}
          <path d="M0 242H1440" stroke="#E3C98A" strokeWidth="1.2" />
          {/* Left Villa Roof & Arch Silhouette */}
          <path
            d="M40 242V178L118 134L196 178V242M84 242V200C84 189 93 180 104 180H132C143 180 152 189 152 200V242"
            stroke="#E3C98A"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M196 242V190H278V242M218 214H256"
            stroke="#E3C98A"
            strokeWidth="1.4"
          />
          {/* Palm Tree Left */}
          <path
            d="M342 242C340 198 348 160 364 116M364 116C340 112 320 120 306 134M364 116C346 98 326 94 310 100M364 116C386 106 408 112 422 128M364 116C382 94 402 90 416 96"
            stroke="#E3C98A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Center Contemporary Goa Estate Silhouette */}
          <path
            d="M475 242V156H628V242M460 156H648M504 156V118L566 86L628 118V156M544 242V194H590V242M628 242V178H744V242M660 202H712"
            stroke="#E3C98A"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Palm Cluster Center-Right */}
          <path
            d="M846 242C850 194 842 152 828 106M828 106C804 102 784 112 770 126M828 106C812 86 792 84 776 92M828 106C852 96 874 102 888 120M828 106C846 84 868 82 882 88"
            stroke="#E3C98A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Right Boutique Residences & Heritage Archway */}
          <path
            d="M956 242V168H1072V242M978 168V130H1050V168M1072 242V146L1154 108L1236 146V242M1120 242V196C1120 183 1131 172 1144 172H1164C1177 172 1188 183 1188 196V242"
            stroke="#E3C98A"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Far Right Palm */}
          <path
            d="M1320 242C1318 202 1326 168 1340 128M1340 128C1318 124 1298 132 1286 146M1340 128C1362 120 1384 126 1398 140M1340 128C1356 108 1376 106 1390 112"
            stroke="#E3C98A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 px-6 pb-8 pt-14 sm:px-10 lg:px-14 lg:pt-16">
          {/* 4-Column Main Footer Grid */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand */}
            <div className="lg:col-span-4">
              <Link
                to="/"
                aria-label="MGB Realty Home"
                className="group inline-block"
              >
                <LogoMark variant="light" size="lg" />
              </Link>
              <p className="mt-4 font-serif text-xl italic text-gold-300">
                {BRAND.tagline}
              </p>
              <p className="mt-2.5 text-[11px] font-bold tracking-[0.2em] text-ivory-100/70">
                {BRAND.pillars}
              </p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory-100/70">
                Boutique Goa real estate consultancy guiding buyers and investors
                through curated plots, villas, apartments, and transparent documentation.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-forest-800/80 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-gold-300">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold-500" />
                <span>{BRAND.reraDisplay}</span>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow MGB Realty on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/35 bg-forest-800/80 text-gold-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-300 hover:bg-gold-500 hover:text-forest-950"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <span className="text-xs font-medium text-ivory-100/65">
                  Follow {BRAND.instagramHandle}
                </span>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
                Quick Links
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-ivory-100/80 transition-colors hover:text-gold-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Our Services */}
            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
                Our Services
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {FOOTER_SERVICE_LINKS.map((service) => (
                  <li key={service.label}>
                    <Link
                      to={service.to}
                      className="text-ivory-100/80 transition-colors hover:text-gold-300"
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Get in Touch */}
            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
                Get in Touch
              </h3>
              <div className="mt-5 space-y-3 text-sm text-ivory-100/85">
                <a
                  href={BRAND.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-gold-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND.emailHref}
                  className="flex items-center gap-3 transition-colors hover:text-gold-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-500" />
                  <span className="break-all">{BRAND.email}</span>
                </a>
                <div className="flex items-center gap-3 text-ivory-100/70">
                  <MapPin className="h-4 w-4 shrink-0 text-gold-500" />
                  <span>{BRAND.regionFull}</span>
                </div>
              </div>

              {/* Compact Quick Enquiry Input */}
              <form onSubmit={handleQuickEnquire} className="mt-6">
                <label
                  htmlFor="footer-quick-enquiry"
                  className="mb-2 block text-xs font-medium text-ivory-100/75"
                >
                  Quick WhatsApp Enquiry
                </label>
                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-forest-800/75 p-1.5 pl-4 focus-within:border-gold-500">
                  <input
                    id="footer-quick-enquiry"
                    type="text"
                    value={quickNote}
                    onChange={(e) => setQuickNote(e.target.value)}
                    placeholder="Enquire Now (e.g. Villa in North Goa)"
                    className="w-full min-w-0 bg-transparent text-xs text-ivory-50 placeholder:text-ivory-100/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send quick enquiry on WhatsApp"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-500 text-forest-950 transition-all duration-200 hover:scale-105 hover:bg-gold-300"
                  >
                    {submitted ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {submitted && (
                  <p className="mt-2 text-xs text-gold-300">
                    Opening WhatsApp enquiry...
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 flex flex-col items-center gap-3.5 border-t border-white/10 pt-6 text-xs text-ivory-100/65 md:grid md:grid-cols-3">
            <p className="text-center md:text-left">{BRAND.copyright}</p>

            <p className="text-center">
              Built by{' '}
              <a
                href="https://growitate.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold uppercase tracking-wider text-ivory-50 transition-colors hover:text-gold-300"
              >
                GROWITATE
              </a>
            </p>

            <nav
              aria-label="Legal links"
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 md:justify-end"
            >
              <Link
                to="/legal#privacy"
                className="transition-colors hover:text-gold-300"
              >
                Privacy
              </Link>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <Link
                to="/legal#terms"
                className="transition-colors hover:text-gold-300"
              >
                Terms
              </Link>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <Link
                to="/legal#refund"
                className="transition-colors hover:text-gold-300"
              >
                Refund
              </Link>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <Link
                to="/legal#disclaimer"
                className="transition-colors hover:text-gold-300"
              >
                Disclaimer
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
