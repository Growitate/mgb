import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';
import { ScrollToTop } from './components/PageTransition';
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { useSavedProperties } from './hooks/useSavedProperties';

export default function App() {
  const location = useLocation();
  const { savedIds, isSaved, toggleSave } = useSavedProperties();

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />

      {/* Skip to main content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest-950 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-gold-300 focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="flex min-h-screen flex-col bg-ivory-50 text-ink-900">
        <Navbar />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <Home isSaved={isSaved} onToggleSave={toggleSave} />
                }
              />
              <Route
                path="/properties"
                element={
                  <Properties
                    savedIds={savedIds}
                    isSaved={isSaved}
                    onToggleSave={toggleSave}
                  />
                }
              />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/legal" element={<Legal />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
        <WhatsAppFab />
      </div>
    </MotionConfig>
  );
}
