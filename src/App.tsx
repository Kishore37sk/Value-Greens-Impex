import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/Navbar/Navbar';
import { Footer } from '@/components/Footer/Footer';
import { WhatsAppButton } from '@/components/WhatsApp/WhatsAppButton';
import { ScrollProgress } from '@/components/ScrollAnimations/ScrollProgress';
import { SmoothScroll, ScrollToTop } from '@/components/ScrollAnimations/SmoothScroll';
import { PageTransition } from '@/components/layout/PageTransition';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import Home from '@/pages/Home/Home';

/* Everything except the home page is split out of the initial bundle. */
const About = lazy(() => import('@/pages/About/About'));
const Products = lazy(() => import('@/pages/Products/Products'));
const Spices = lazy(() => import('@/pages/Spices/Spices'));
const Garments = lazy(() => import('@/pages/Garments/Garments'));
const Contact = lazy(() => import('@/pages/Contact/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));

/** Minimal placeholder while a route chunk loads — no full-screen spinner. */
function RouteFallback() {
  return <div className="min-h-[70vh]" aria-hidden="true" />;
}

export default function App() {
  const location = useLocation();
  // Keeps the html class in sync so CSS can opt out of reveal animations.
  useReducedMotion();

  return (
    <>
      <SmoothScroll />
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />

      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname}>
            <Suspense fallback={<RouteFallback />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/spices" element={<Spices />} />
                <Route path="/products/garments" element={<Garments />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </PageTransition>
        </AnimatePresence>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
