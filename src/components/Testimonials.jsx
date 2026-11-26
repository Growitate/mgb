import React from 'react';
import { Quote } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

/**
 * OPTIONAL HIDDEN COMPONENT — Reserved for future verified client reviews.
 * -------------------------------------------------------------------------
 * Per MGB Realty brand guidelines, no fabricated testimonials are displayed
 * on the live site. Once verified client reviews are collected, pass an array
 * of `{ id, quote, author, location, propertyType }` objects to <Testimonials />
 * and render it inside Home.jsx or About.jsx.
 */
export function Testimonials({ items = [] }) {
  if (!items.length) return null;

  return (
    <section className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow="Client Stories"
          title="Trusted Across Goa"
          description="Words from buyers, investors, and families who partnered with MGB Realty."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-[24px] border border-forest-950/[0.06] bg-white p-7 shadow-subtle"
            >
              <div>
                <Quote className="h-7 w-7 text-gold-500" aria-hidden="true" />
                <p className="mt-4 font-serif text-lg leading-relaxed text-forest-800">
                  “{item.quote}”
                </p>
              </div>
              <footer className="mt-6 border-t border-forest-950/10 pt-4">
                <p className="text-sm font-bold text-forest-950">
                  {item.author}
                </p>
                <p className="text-xs text-ink-500">
                  {item.propertyType} · {item.location}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
