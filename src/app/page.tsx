import Header       from '@/components/Header';
import Hero         from '@/components/Hero';
import Marquee      from '@/components/Marquee';
import About        from '@/components/About';
import Purpose      from '@/components/Purpose';
import Objectives   from '@/components/Objectives';
import Services     from '@/components/Services';
import WhyUs        from '@/components/WhyUs';
import Products     from '@/components/Products';
import Contact      from '@/components/Contact';
import Footer       from '@/components/Footer';
import ClientEffects from '@/components/ClientEffects';

/**
 * Root page — composes every section in order.
 * Server Component by default; interactive pieces are
 * individually marked 'use client' where needed.
 */
export default function Home() {
  return (
    <>
      {/* Accessibility skip link */}
      <a href="#main" className="skip-link">Skip to main content</a>

      {/* Scroll progress bar */}
      <div className="progress" id="progress" />

      {/* Client-side effects (scroll, reveal, parallax) */}
      <ClientEffects />

      {/* Navigation */}
      <Header />

      {/* Page content */}
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Purpose />
        <Objectives />
        <Services />
        <WhyUs />
        <Products />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
