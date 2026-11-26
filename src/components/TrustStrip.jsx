import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Handshake, MapPin, ShieldCheck } from 'lucide-react';
import { TRUST_STRIP_ITEMS } from '../data/site';

const ICON_MAP = {
  Compass,
  MapPin,
  ShieldCheck,
  Handshake,
};

export function TrustStrip() {
  return (
    <section aria-label="Why clients trust MGB Realty" className="pt-6 sm:pt-7">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[24px] border border-forest-950/[0.06] bg-white shadow-soft"
        >
          <div className="grid grid-cols-1 divide-y divide-forest-950/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {TRUST_STRIP_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || ShieldCheck;
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 px-6 py-5 sm:py-6 ${
                    idx === 2 ? 'sm:border-t sm:border-forest-950/10 lg:border-t-0' : ''
                  } ${
                    idx === 3 ? 'sm:border-t sm:border-forest-950/10 lg:border-t-0' : ''
                  } ${
                    idx === 1 || idx === 3 ? 'sm:border-l sm:border-forest-950/10' : ''
                  }`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ivory-100 text-forest-600 ring-1 ring-gold-500/25">
                    <Icon className="h-5 w-5 text-forest-600" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-sans text-sm font-bold leading-snug text-forest-800">
                      {item.label}
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-500">
                      {item.sublabel}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
