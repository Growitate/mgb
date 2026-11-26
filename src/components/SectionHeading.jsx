import React from 'react';
import { motion } from 'framer-motion';

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = 'left',
  rightSlot = null,
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-5 ${
        isCentered
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <div
            className={`eyebrow-label mb-3 inline-flex items-center gap-2.5 ${
              dark ? 'text-gold-300' : 'text-gold-700'
            }`}
          >
            <span
              className="h-2 w-2 rounded-full bg-gold-500 ring-4 ring-gold-500/20"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2
          className={`section-heading ${
            dark ? 'text-ivory-50' : 'text-forest-800'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3.5 text-[16px] leading-relaxed ${
              dark ? 'text-ivory-100/75' : 'text-ink-500'
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {rightSlot && (
        <div className="flex shrink-0 items-center gap-3">{rightSlot}</div>
      )}
    </motion.div>
  );
}
