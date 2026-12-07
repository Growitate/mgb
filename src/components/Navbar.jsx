import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X, Phone, Mail, Instagram } from 'lucide-react';
import { BRAND, NAV_LINKS, getWhatsAppUrl } from '../data/site';
import { LogoMark } from './LogoMark';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll & close on Escape when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const bookViewingUrl = getWhatsAppUrl(
    'Hi MGB Realty, I would like to book a property viewing in Goa.'
  );

  return (
    <>
      <header className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40 px-3 sm:top-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={`isolate mx-auto flex h-[64px] max-w-[1280px] items-center justify-between gap-2 rounded-full bg-white px-3.5 xs:h-[68px] sm:h-[72px] sm:px-6 transition-shadow duration-300 ${
            scrolled
              ? 'border border-forest-950/12 shadow-soft'
              : 'border border-forest-950/10 shadow-subtle'
          }`}
        >
          {/* Brand */}
          <Link
            to="/"
            className="group rounded-full py-1 pr-2 focus-visible:outline-gold-500"
            aria-label="MGB Realty Home"
          >
            <LogoMark variant="dark" />
          </Link>

          {/* Desktop Center Navigation */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'text-forest-950'
                        : 'text-ink-500 hover:text-forest-800'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-ivory-100 ring-1 ring-gold-500/35"
                        />
                      )}
                      {item.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={bookViewingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold hidden !px-5 !py-2.5 text-sm md:inline-flex"
            >
              <span>Book a Viewing</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-950/10 bg-ivory-50 text-forest-950 transition-colors hover:bg-ivory-100 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Slide-in Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-forest-950/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="safe-bottom ml-auto flex h-full max-h-[100dvh] w-full max-w-sm flex-col justify-between overflow-y-auto overscroll-contain bg-forest-950 px-6 pt-6 text-ivory-50 shadow-2xl"
            >
              {/* Top Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="group"
                >
                  <LogoMark variant="light" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-ivory-50 transition-colors hover:bg-white/15"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <nav className="my-8 flex flex-col gap-2">
                {NAV_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * idx + 0.08 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-2xl px-4 py-3.5 font-serif text-2xl font-medium transition-colors ${
                          isActive
                            ? 'bg-forest-800 text-gold-300'
                            : 'text-ivory-50 hover:bg-white/5'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-5 w-5 text-gold-500" />
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom CTA + Contact */}
              <div className="space-y-5 border-t border-white/10 pt-6">
                <a
                  href={bookViewingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full justify-center"
                >
                  <span>Book a Viewing</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <div className="space-y-2.5 text-sm text-ivory-100/80">
                  <a
                    href={BRAND.phoneHref}
                    className="flex items-center gap-3 hover:text-gold-300"
                  >
                    <Phone className="h-4 w-4 text-gold-500" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                  <a
                    href={BRAND.emailHref}
                    className="flex items-center gap-3 hover:text-gold-300"
                  >
                    <Mail className="h-4 w-4 text-gold-500" />
                    <span>{BRAND.email}</span>
                  </a>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-gold-300"
                  >
                    <Instagram className="h-4 w-4 text-gold-500" />
                    <span>{BRAND.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
