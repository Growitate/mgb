import React from 'react';
import { motion } from 'framer-motion';
import { getWhatsAppUrl } from '../data/site';
import { WhatsAppIcon } from './LogoMark';

export function WhatsAppFab() {
  const url = getWhatsAppUrl(
    'Hi MGB Realty, I would like to connect regarding Goa properties.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7">
      <div className="group relative flex items-center">
        {/* Desktop Hover Tooltip */}
        <span
          aria-hidden="true"
          className="pointer-events-none mr-3 hidden translate-x-2 rounded-full bg-forest-950 px-3.5 py-2 text-xs font-semibold text-ivory-50 opacity-0 shadow-soft ring-1 ring-gold-500/35 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block"
        >
          Chat on WhatsApp
        </span>

        {/* Gentle Gold Pulse Ring */}
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.24, 1], opacity: [0.45, 0, 0.45] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-0 h-14 w-14 rounded-full border-2 border-gold-500"
        />

        <motion.a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with MGB Realty on WhatsApp"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#16573E] text-white shadow-lifted ring-2 ring-gold-500 transition-colors hover:bg-forest-950"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </motion.a>
      </div>
    </div>
  );
}
