import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, Shield } from 'lucide-react';
import { LEGAL_SECTIONS } from '../data/legal';
import { BRAND, getWhatsAppUrl } from '../data/site';
import { PageTransition } from '../components/PageTransition';
import { SEO } from '../components/SEO';

const VALID_IDS = LEGAL_SECTIONS.map((s) => s.id);

export function Legal() {
  const { hash } = useLocation();
  const navigate = useNavigate();

  const resolveTab = (rawHash) => {
    const cleaned = (rawHash || '').replace('#', '').toLowerCase();
    return VALID_IDS.includes(cleaned) ? cleaned : 'privacy';
  };

  const [activeTab, setActiveTab] = useState(() => resolveTab(hash));

  useEffect(() => {
    setActiveTab(resolveTab(hash));
  }, [hash]);

  const handleSelectTab = (id) => {
    setActiveTab(id);
    navigate(`/legal#${id}`, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentSection =
    LEGAL_SECTIONS.find((s) => s.id === activeTab) || LEGAL_SECTIONS[0];

  return (
    <PageTransition>
      <SEO
        title={`${currentSection.label} | MGB Realty`}
        description={`Read MGB Realty's ${currentSection.label} covering Goa real estate advisory, indicative listings, and client privacy.`}
        path={`/legal#${currentSection.id}`}
      />

      {/* Compact Legal Header */}
      <section className="pt-24 sm:pt-28">
        <div className="container-site">
          <div className="rounded-[28px] bg-forest-950 px-6 py-10 text-ivory-50 shadow-soft sm:px-10 sm:py-12 lg:px-14">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-ivory-100/70"
            >
              <Link to="/" className="hover:text-gold-300">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-gold-500" />
              <span className="text-gold-300">Legal & Policies</span>
            </nav>

            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-serif text-3xl font-semibold sm:text-4xl">
                  Legal & Policies
                </h1>
                <p className="mt-2 max-w-xl text-sm text-ivory-100/75">
                  Clear terms, privacy commitments, refund clarity, and real estate
                  listing disclaimers for MGB Realty clients.
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold-500/35 bg-forest-800/80 px-4 py-2 text-xs font-semibold text-gold-300">
                <Shield className="h-3.5 w-3.5 text-gold-500" />
                <span>{BRAND.reraDisplay}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabbed Policy Content */}
      <section className="py-10 md:py-16">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Sticky Side Tabs on Desktop / Scrollable Pills on Mobile */}
            <aside className="lg:col-span-3">
              <div
                role="tablist"
                aria-label="Legal policy sections"
                className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-28 lg:flex-col lg:overflow-visible lg:pb-0"
              >
                {LEGAL_SECTIONS.map((section) => {
                  const isActive = section.id === activeTab;
                  return (
                    <button
                      key={section.id}
                      id={section.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-controls={`legal-panel-${section.id}`}
                      onClick={() => handleSelectTab(section.id)}
                      className={`shrink-0 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-forest-950 text-gold-300 shadow-subtle'
                          : 'border border-forest-950/10 bg-white text-forest-800 hover:bg-ivory-100'
                      }`}
                    >
                      {section.label}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Readable Editorial Panel (max-w-[720px]) */}
            <div className="lg:col-span-9">
              <article
                id={`legal-panel-${currentSection.id}`}
                role="tabpanel"
                aria-labelledby={currentSection.id}
                className="rounded-[28px] border border-forest-950/[0.06] bg-white p-6 shadow-soft sm:p-10 lg:p-12"
              >
                <div className="max-w-[720px]">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-950/10 pb-6">
                    <div>
                      <span className="eyebrow-label inline-flex items-center gap-2 text-gold-700">
                        <Shield className="h-3.5 w-3.5 text-gold-700" />
                        {BRAND.name} Policy
                      </span>
                      <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-800">
                        {currentSection.label}
                      </h2>
                    </div>
                    <span className="rounded-full bg-ivory-100 px-3.5 py-1 text-xs font-semibold text-ink-500">
                      {currentSection.updated}
                    </span>
                  </div>

                  <p className="mt-6 text-[16px] leading-[1.7] text-ink-900">
                    {currentSection.intro}
                  </p>

                  <div className="mt-8 space-y-7">
                    {currentSection.clauses.map((clause) => (
                      <section key={clause.heading}>
                        <h3 className="font-serif text-xl font-semibold text-forest-800">
                          {clause.heading}
                        </h3>
                        <p className="mt-2.5 text-[16px] leading-[1.72] text-ink-500">
                          {clause.body}
                        </p>
                      </section>
                    ))}
                  </div>

                  {/* Clear Next Action */}
                  <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ivory-100 p-5">
                    <div>
                      <p className="text-sm font-bold text-forest-800">
                        Have questions about our policies or listing terms?
                      </p>
                      <p className="mt-0.5 text-xs text-ink-500">
                        Reach us at {BRAND.email} or {BRAND.phoneDisplay}.
                      </p>
                    </div>
                    <a
                      href={getWhatsAppUrl(
                        `Hi MGB Realty, I have a question regarding your ${currentSection.label}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-forest !px-5 !py-2.5 text-xs"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
