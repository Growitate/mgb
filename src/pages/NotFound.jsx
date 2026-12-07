import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import { BrandEmblem } from '../components/LogoMark';
import { PageTransition } from '../components/PageTransition';
import { SEO } from '../components/SEO';

export function NotFound() {
  return (
    <PageTransition>
      <SEO
        title="Page Not Found | MGB Realty"
        description="The page you requested could not be found on MGB Realty."
        path="/404"
      />

      <section className="pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl rounded-[28px] border border-forest-950/[0.06] bg-white px-6 py-16 text-center shadow-soft sm:px-12">
            <BrandEmblem
              variant="dark"
              full
              alt="MGB Realty — Discovering Home, Together"
              className="mx-auto mb-6 h-24 w-auto"
            />
            <span className="eyebrow-label inline-flex items-center gap-2 text-gold-700">
              <span className="h-2 w-2 rounded-full bg-gold-500" />
              404 · Page Not Found
            </span>
            <h1 className="mt-4 font-serif text-5xl font-semibold text-forest-800 sm:text-6xl">
              Off the Map in Goa
            </h1>
            <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-ink-500">
              The page you are looking for may have moved or no longer exists.
              Return home or explore our curated Goa property portfolio.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link to="/properties" className="btn-gold">
                <span>Explore Properties</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/" className="btn-forest">
                <Home className="h-4 w-4 text-gold-300" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
