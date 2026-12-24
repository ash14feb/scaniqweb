import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyCardless from './components/WhyCardless';
import Products from './components/Products';
import Features from './components/Features';
import WhyUs from './components/WhyUs';
import MobileApp from './components/MobileApp';
import POS from './components/POS';
import Services from './components/Services';
import FAQ from './components/FAQ';
import Careers from './components/Careers';
import Footer from './components/Footer';
import DigitalTicket from './components/DigitalTicket';
import WhatsAppButton from './components/WhatsAppButton';

function getInitialView(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('view');
}

export default function App() {
  const [view, setView] = useState<string | null>(getInitialView);

  useEffect(() => {
    const syncView = () => {
      setView(new URLSearchParams(window.location.search).get('view'));
    };
    window.addEventListener('popstate', syncView);

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;

    return () => window.removeEventListener('popstate', syncView);
  }, []);

  if (view === 'digitalticket') {
    return (
      <>
        <DigitalTicket />
        <WhatsAppButton />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden selection:bg-[#0E7490] selection:text-white">
      <Header />
      <main>
        <Hero />
        <WhyCardless />
        <Products />
        <Features />
        <WhyUs />
        <MobileApp />
        <POS />
        <Services />
        <FAQ />
        <Careers />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
