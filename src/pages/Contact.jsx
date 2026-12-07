import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/site';
import { FAQS } from '../data/faqs';
import { GoaMap } from '../components/GoaMap';
import { SectionHeading } from '../components/SectionHeading';
import { BrandEmblem, WhatsAppIcon } from '../components/LogoMark';
import { PageTransition } from '../components/PageTransition';
import { SEO } from '../components/SEO';

const INTEREST_OPTIONS = [
  'Buy',
  'Rent',
  'Invest',
  'Loan Assistance',
  'Documentation',
];

const BUDGET_OPTIONS = [
  'Under ₹1 Cr',
  '₹1 Cr – ₹2.5 Cr',
  '₹2.5 Cr – ₹5 Cr',
  '₹5 Cr+',
  'Rental (₹40k – ₹1L+/mo)',
  'Open / Advisory Needed',
];

export function Contact() {
  const [searchParams] = useSearchParams();
  const initialInterest = INTEREST_OPTIONS.includes(searchParams.get('interest'))
    ? searchParams.get('interest')
    : 'Buy';

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    interest: initialInterest,
    budget: '₹1 Cr – ₹2.5 Cr',
    message: '',
    channel: 'whatsapp',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [openFaq, setOpenFaq] = useState(FAQS[0].id);

  useEffect(() => {
    const paramInterest = searchParams.get('interest');
    if (paramInterest && INTEREST_OPTIONS.includes(paramInterest)) {
      setForm((prev) => ({ ...prev, interest: paramInterest }));
    }
  }, [searchParams]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Please share a brief note about your requirement.';
    }
    return nextErrors;
  };

  const buildSummaryText = (data) =>
    [
      `Hi MGB Realty, I'd like to enquire via your website:`,
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Email: ${data.email.trim()}`,
      `Interested in: ${data.interest}`,
      `Budget Range: ${data.budget}`,
      `Message: ${data.message.trim()}`,
    ].join('\n');

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const summary = buildSummaryText(form);
    const whatsappHref = getWhatsAppUrl(summary);
    const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `Property Enquiry (${form.interest}) — ${form.name.trim()}`
    )}&body=${encodeURIComponent(summary)}`;

    // Open synchronously within user gesture so iOS Safari & in-app browsers never block it
    if (form.channel === 'whatsapp') {
      const popup = window.open(whatsappHref, '_blank', 'noopener,noreferrer');
      if (!popup) {
        window.location.href = whatsappHref;
      }
    } else {
      window.location.href = mailtoHref;
    }

    setSubmitting(false);
    setSubmittedPayload({
      name: form.name.trim(),
      channel: form.channel,
      whatsappHref,
      mailtoHref,
    });
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <PageTransition>
      <SEO
        title="Contact MGB Realty | Goa Real Estate Enquiries"
        description="Reach MGB Realty on WhatsApp, phone, or email to book a viewing, shortlist Goa plots, villas, or apartments, or discuss home loans and documentation."
        path="/contact"
      />

      {/* Page Header */}
      <section className="pt-24 sm:pt-28">
        <div className="container-site">
          <div className="rounded-[28px] border border-forest-950/[0.06] bg-white px-6 py-10 shadow-soft sm:px-10 sm:py-14 lg:px-14">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-ink-500"
            >
              <Link to="/" className="transition-colors hover:text-forest-800">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-gold-700" />
              <span className="text-forest-800">Contact</span>
            </nav>

            <span className="eyebrow-label mt-5 inline-flex items-center gap-2 text-gold-700">
              <span className="h-2 w-2 rounded-full bg-gold-500" />
              Get in Touch
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-forest-800 sm:text-5xl">
              Let’s Discuss Your Goa Requirement
            </h1>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-500">
              Whether you’re looking to buy a plot or villa, arrange a viewing,
              explore post-sales rentals, or clarify documentation—our desk is
              one message away.
            </p>
          </div>
        </div>
      </section>

      {/* Split Layout: Dark Forest Contact Details Card + Light Enquiry Form */}
      <section className="py-10 md:py-16">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Dark forest-950 Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-between rounded-[24px] bg-forest-950 p-7 text-ivory-50 shadow-lifted sm:p-10 lg:col-span-5"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <span className="eyebrow-label inline-flex items-center gap-2 text-gold-300">
                    <span className="h-2 w-2 rounded-full bg-gold-500" />
                    Direct Desk
                  </span>
                  <BrandEmblem
                    variant="light"
                    alt="MGB Realty logo"
                    className="h-11 w-auto"
                  />
                </div>
                <h2 className="font-serif text-3xl font-semibold text-ivory-50">
                  Speak Directly With Us
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory-100/75">
                  Personalised consultations, private site visits, and live
                  video walkthroughs across North and South Goa.
                </p>

                <ul className="mt-8 space-y-5">
                  <li>
                    <a
                      href={BRAND.phoneHref}
                      className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-gold-500/45 hover:bg-forest-800/70"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-800 text-gold-500 ring-1 ring-gold-500/35">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90">
                          Phone / WhatsApp
                        </span>
                        <span className="mt-1 block text-base font-bold text-ivory-50 group-hover:text-gold-300">
                          {BRAND.phoneDisplay}
                        </span>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a
                      href={BRAND.emailHref}
                      className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-gold-500/45 hover:bg-forest-800/70"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-800 text-gold-500 ring-1 ring-gold-500/35">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90">
                          Email
                        </span>
                        <span className="mt-1 block break-all text-base font-bold text-ivory-50 group-hover:text-gold-300">
                          {BRAND.email}
                        </span>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-gold-500/45 hover:bg-forest-800/70"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-800 text-gold-500 ring-1 ring-gold-500/35">
                        <Instagram className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90">
                          Instagram
                        </span>
                        <span className="mt-1 block text-base font-bold text-ivory-50 group-hover:text-gold-300">
                          {BRAND.instagramHandle}
                        </span>
                      </div>
                    </a>
                  </li>

                  <li className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-800 text-gold-500 ring-1 ring-gold-500/35">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90">
                        Coverage
                      </span>
                      <span className="mt-1 block text-base font-bold text-ivory-50">
                        {BRAND.regionFull}
                      </span>
                      <span className="mt-0.5 block text-xs text-ivory-100/65">
                        North Goa · Panaji & Dona Paula · South Goa
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4 rounded-2xl border border-gold-500/30 bg-forest-800/55 p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-950 text-gold-500 ring-1 ring-gold-500/40">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90">
                        Goa RERA Registered
                      </span>
                      <span className="mt-1 block text-base font-bold tracking-wide text-ivory-50">
                        Reg. No.: {BRAND.reraNumber}
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
                <a
                  href={getWhatsAppUrl(
                    'Hi MGB Realty, I would like to connect regarding Goa properties.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full justify-center"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="btn-ghost-dark w-full justify-center"
                >
                  <Phone className="h-4 w-4 text-gold-300" />
                  <span>Call Now</span>
                </a>
              </div>
            </motion.div>

            {/* Right Light Enquiry Form with Floating Labels */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-[24px] border border-forest-950/[0.06] bg-white p-7 shadow-soft sm:p-10 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-forest-800">
                    Send an Enquiry
                  </h2>
                  <p className="mt-1 text-sm text-ink-500">
                    Share your brief below—we’ll prepare your message directly
                    for WhatsApp or email.
                  </p>
                </div>
              </div>

              {submittedPayload ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 rounded-[22px] border border-gold-500/40 bg-ivory-50 p-7 text-center"
                >
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-950 text-gold-300 shadow-soft">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-800">
                    Thank you, {submittedPayload.name}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-500">
                    Your enquiry is ready. If your{' '}
                    {submittedPayload.channel === 'whatsapp'
                      ? 'WhatsApp'
                      : 'email'}{' '}
                    window didn’t open automatically, use either direct button
                    below to send it immediately.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={submittedPayload.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <a
                      href={submittedPayload.mailtoHref}
                      className="btn-forest"
                    >
                      <Mail className="h-4 w-4 text-gold-300" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedPayload(null);
                      setForm((prev) => ({ ...prev, message: '' }));
                    }}
                    className="mt-6 text-xs font-semibold text-ink-500 underline hover:text-forest-800"
                  >
                    Submit another enquiry
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-7 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Floating Label: Name */}
                    <div>
                      <div className="relative">
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          placeholder=" "
                          aria-invalid={Boolean(errors.name)}
                          className={`peer block w-full rounded-[14px] border bg-ivory-50/70 px-4 pb-2.5 pt-6 text-sm text-ink-900 transition-colors focus:bg-white focus:outline-none ${
                            errors.name
                              ? 'border-red-600 focus:border-red-600'
                              : 'border-forest-950/15 focus:border-forest-600'
                          }`}
                        />
                        <label
                          htmlFor="contact-name"
                          className="pointer-events-none absolute left-4 top-2 text-[11px] font-bold uppercase tracking-wider text-ink-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-forest-600"
                        >
                          Full Name *
                        </label>
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Floating Label: Phone */}
                    <div>
                      <div className="relative">
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder=" "
                          aria-invalid={Boolean(errors.phone)}
                          className={`peer block w-full rounded-[14px] border bg-ivory-50/70 px-4 pb-2.5 pt-6 text-sm text-ink-900 transition-colors focus:bg-white focus:outline-none ${
                            errors.phone
                              ? 'border-red-600 focus:border-red-600'
                              : 'border-forest-950/15 focus:border-forest-600'
                          }`}
                        />
                        <label
                          htmlFor="contact-phone"
                          className="pointer-events-none absolute left-4 top-2 text-[11px] font-bold uppercase tracking-wider text-ink-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-forest-600"
                        >
                          Phone / WhatsApp *
                        </label>
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Floating Label: Email */}
                  <div>
                    <div className="relative">
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder=" "
                        aria-invalid={Boolean(errors.email)}
                        className={`peer block w-full rounded-[14px] border bg-ivory-50/70 px-4 pb-2.5 pt-6 text-sm text-ink-900 transition-colors focus:bg-white focus:outline-none ${
                          errors.email
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-forest-950/15 focus:border-forest-600'
                        }`}
                      />
                      <label
                        htmlFor="contact-email"
                        className="pointer-events-none absolute left-4 top-2 text-[11px] font-bold uppercase tracking-wider text-ink-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-forest-600"
                      >
                        Email Address *
                      </label>
                    </div>
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Interest + Budget Selects */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="relative">
                      <select
                        id="contact-interest"
                        value={form.interest}
                        onChange={(e) => handleChange('interest', e.target.value)}
                        className="block w-full cursor-pointer rounded-[14px] border border-forest-950/15 bg-ivory-50/70 px-4 pb-2.5 pt-6 text-sm font-medium text-forest-800 transition-colors focus:border-forest-600 focus:bg-white focus:outline-none"
                      >
                        {INTEREST_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <label
                        htmlFor="contact-interest"
                        className="pointer-events-none absolute left-4 top-2 text-[11px] font-bold uppercase tracking-wider text-ink-500"
                      >
                        I’m Interested In
                      </label>
                    </div>

                    <div className="relative">
                      <select
                        id="contact-budget"
                        value={form.budget}
                        onChange={(e) => handleChange('budget', e.target.value)}
                        className="block w-full cursor-pointer rounded-[14px] border border-forest-950/15 bg-ivory-50/70 px-4 pb-2.5 pt-6 text-sm font-medium text-forest-800 transition-colors focus:border-forest-600 focus:bg-white focus:outline-none"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <label
                        htmlFor="contact-budget"
                        className="pointer-events-none absolute left-4 top-2 text-[11px] font-bold uppercase tracking-wider text-ink-500"
                      >
                        Budget Range
                      </label>
                    </div>
                  </div>

                  {/* Floating Label: Message */}
                  <div>
                    <div className="relative">
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder=" "
                        aria-invalid={Boolean(errors.message)}
                        className={`peer block w-full resize-y rounded-[14px] border bg-ivory-50/70 px-4 pb-3 pt-6 text-sm text-ink-900 transition-colors focus:bg-white focus:outline-none ${
                          errors.message
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-forest-950/15 focus:border-forest-600'
                        }`}
                      />
                      <label
                        htmlFor="contact-message"
                        className="pointer-events-none absolute left-4 top-2 text-[11px] font-bold uppercase tracking-wider text-ink-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-forest-600"
                      >
                        Message & Preferred Goa Location *
                      </label>
                    </div>
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Preferred Send Channel + Gold Submit */}
                  <div className="flex flex-col justify-between gap-4 border-t border-forest-950/10 pt-5 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2 text-xs font-semibold text-ink-500">
                      <span>Send via:</span>
                      <button
                        type="button"
                        onClick={() => handleChange('channel', 'whatsapp')}
                        className={`rounded-full px-3 py-1.5 transition-colors ${
                          form.channel === 'whatsapp'
                            ? 'bg-forest-950 text-gold-300'
                            : 'bg-ivory-100 text-forest-800 hover:bg-ivory-100/80'
                        }`}
                      >
                        WhatsApp
                      </button>
                      <button
                        type="button"
                        onClick={() => handleChange('channel', 'email')}
                        className={`rounded-full px-3 py-1.5 transition-colors ${
                          form.channel === 'email'
                            ? 'bg-forest-950 text-gold-300'
                            : 'bg-ivory-100 text-forest-800 hover:bg-ivory-100/80'
                        }`}
                      >
                        Email
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold disabled:cursor-not-allowed disabled:opacity-75"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Preparing Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Enquiry</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Map Placeholder Block ("Goa") */}
      <section className="pb-12 md:pb-20">
        <div className="container-site">
          <GoaMap />
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="pb-14 md:pb-24">
        <div className="container-site">
          <div className="rounded-[28px] border border-forest-950/[0.06] bg-white px-6 py-12 shadow-soft sm:px-10 sm:py-16 lg:px-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Frequently Asked"
                  title="Common Questions"
                  description="Practical answers about documentation, zoning checks, home loans, rentals, and scheduling viewings across Goa."
                />
              </div>

              <div className="lg:col-span-7">
                <div className="divide-y divide-forest-950/10 border-y border-forest-950/10">
                  {FAQS.map((faq) => {
                    const isOpen = openFaq === faq.id;
                    return (
                      <div key={faq.id} className="py-5">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaq(isOpen ? null : faq.id)
                          }
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${faq.id}`}
                          className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-gold-500"
                        >
                          <span className="font-serif text-lg font-semibold text-forest-800 sm:text-xl">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-gold-700 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`faq-answer-${faq.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="pt-3.5 text-[15px] leading-relaxed text-ink-500">
                                {faq.answer}
                              </p>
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
    </PageTransition>
  );
}
