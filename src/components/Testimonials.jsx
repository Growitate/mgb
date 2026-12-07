import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { CLIENT_TESTIMONIALS } from '../data/site';
import { SectionHeading } from './SectionHeading';

export function Testimonials({
  items = CLIENT_TESTIMONIALS,
  dark = true,
  className = 'pb-12 md:pb-20',
}) {
  if (!items || !items.length) return null;

  const gridCols =
    items.length === 2
      ? 'grid-cols-1 lg:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  if (dark) {
    return (
      <section className={className}>
        <div className="container-site">
          <div className="relative overflow-hidden rounded-[28px] bg-forest-950 px-6 py-12 text-ivory-50 shadow-lifted sm:px-10 sm:py-16 lg:px-14">
            {/* Subtle Gold Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl"
            />

            <div className="relative z-10">
              <SectionHeading
                dark
                eyebrow="Client Testimonials"
                title="What Our Clients Say"
                description="Genuine words from buyers across India and abroad who trusted MGB Realty with their Goa property journey—from shortlisting and financing to registration and mutation."
              />

              <div className={`mt-10 grid gap-6 lg:gap-8 ${gridCols}`}>
                {items.map((item, idx) => {
                  const paragraphs = item.paragraphs
                    ? item.paragraphs
                    : [item.quote];

                  return (
                    <motion.blockquote
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55, delay: idx * 0.1 }}
                      className="flex flex-col justify-between rounded-[24px] border border-gold-500/25 bg-forest-800/65 p-7 shadow-soft backdrop-blur-sm transition-colors duration-300 hover:border-gold-500/45 sm:p-9"
                    >
                      <div>
                        {/* Stars + Quote Icon */}
                        <div className="flex items-center justify-between gap-4">
                          <div
                            className="flex items-center gap-1"
                            aria-label="5 out of 5 stars"
                          >
                            {[...Array(5)].map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className="h-4 w-4 fill-gold-500 text-gold-500"
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <Quote
                            className="h-8 w-8 shrink-0 text-gold-500/35"
                            aria-hidden="true"
                          />
                        </div>

                        {/* Highlight Pull-Line */}
                        {item.highlight && (
                          <p className="mt-5 font-serif text-lg font-medium italic leading-snug text-gold-300 sm:text-xl">
                            {item.highlight}
                          </p>
                        )}

                        {/* Full Testimonial Copy */}
                        <div className="mt-4 space-y-3.5 text-[15px] leading-[1.74] text-ivory-100/85">
                          {paragraphs.map((para, pIdx) => (
                            <p key={pIdx}>
                              {pIdx === 0 ? '“' : ''}
                              {para}
                              {pIdx === paragraphs.length - 1 ? '”' : ''}
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* Author Footer */}
                      <footer className="mt-8 flex items-center gap-4 border-t border-white/10 pt-5">
                        <span
                          aria-hidden="true"
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-950 font-serif text-base font-bold text-gold-300 ring-1 ring-gold-500/45"
                        >
                          {item.initials ||
                            item.author
                              .split(' ')
                              .map((w) => w[0])
                              .slice(0, 2)
                              .join('')}
                        </span>
                        <div>
                          <p className="font-serif text-lg font-semibold text-ivory-50">
                            {item.author}
                          </p>
                          <p className="mt-0.5 text-xs font-semibold tracking-wide text-gold-300/90">
                            {item.meta}
                            {item.context ? (
                              <span className="font-normal text-ivory-100/65">
                                {' '}
                                · {item.context}
                              </span>
                            ) : null}
                          </p>
                        </div>
                      </footer>
                    </motion.blockquote>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow="Client Testimonials"
          title="What Our Clients Say"
          description="Words from buyers, investors, and families who partnered with MGB Realty."
        />

        <div className={`mt-10 grid gap-6 ${gridCols}`}>
          {items.map((item) => {
            const paragraphs = item.paragraphs ? item.paragraphs : [item.quote];
            return (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-[24px] border border-forest-950/[0.06] bg-white p-7 shadow-subtle sm:p-9"
              >
                <div>
                  <Quote className="h-7 w-7 text-gold-500" aria-hidden="true" />
                  <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-500">
                    {paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>
                <footer className="mt-6 border-t border-forest-950/10 pt-4">
                  <p className="text-sm font-bold text-forest-950">
                    {item.author}
                  </p>
                  <p className="text-xs text-ink-500">
                    {item.meta}
                    {item.context ? ` · ${item.context}` : ''}
                  </p>
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
