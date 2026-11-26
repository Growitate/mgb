import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  FileCheck,
  FileSignature,
  Home,
  KeyRound,
  Landmark,
  LineChart,
} from 'lucide-react';

const SERVICE_ICONS = {
  Home,
  KeyRound,
  LineChart,
  FileCheck,
  Landmark,
  FileSignature,
};

export function ServiceCard({
  icon,
  title,
  tagline,
  description,
  enquiryTopic,
  index = 0,
  variant = 'light',
}) {
  const Icon = SERVICE_ICONS[icon] || Home;
  const isTinted = variant === 'ivory';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group flex h-full flex-col justify-between rounded-[24px] border border-forest-950/[0.06] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lifted ${
        isTinted ? 'bg-ivory-100/80 shadow-subtle' : 'bg-white shadow-subtle'
      }`}
    >
      <div>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-950 text-gold-300 ring-1 ring-gold-500/35 transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5 w-5" />
        </span>

        <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-forest-800">
          {title}
        </h3>

        {tagline && (
          <p className="mt-1.5 text-sm font-semibold text-forest-600">
            {tagline}
          </p>
        )}

        {description && (
          <p className="mt-3 text-sm leading-relaxed text-ink-500">
            {description}
          </p>
        )}
      </div>

      {enquiryTopic && (
        <div className="mt-6 border-t border-forest-950/10 pt-4">
          <Link
            to={`/contact?interest=${encodeURIComponent(enquiryTopic)}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-forest-800 transition-colors group-hover:text-forest-600"
          >
            <span>Enquire</span>
            <ArrowUpRight className="h-4 w-4 text-gold-700 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      )}
    </motion.div>
  );
}
