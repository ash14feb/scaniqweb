import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL, buildWhatsAppUrl } from '../lib/constants';

const navItems = [
  { name: 'Card Readers', href: '#products' },
  { name: 'Mobile App', href: '#mobile-app' },
  { name: 'POS', href: '#pos' },
  { name: 'Services', href: '#services' },
  { name: 'Careers', href: '#careers' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const demoHref = buildWhatsAppUrl(
    'Hello SCANEX team, I would like to request a demo of your affordable MagicEye, GFX, and Mini arcade POS readers.'
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-colors duration-200 bg-white/95 backdrop-blur-xl border-b ${
        isScrolled ? 'border-slate-200 shadow-[0_1px_12px_rgba(15,23,42,0.05)]' : 'border-slate-200/70'
      }`}
    >
      <div className="max-w-[1280px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Uploaded SCANEX Brand Logo */}
        <a
          href="#top"
          aria-label="SCANEX Arcade POS Solutions Home"
          className="flex items-center whitespace-nowrap shrink-0"
        >
          <img
            src={BRAND_LOGO_URL}
            alt="SCANEX Arcade POS Solutions"
            className="h-9 md:h-10 w-auto object-contain"
          />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0E7490] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={demoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#0E7490] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Request Demo
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F172A] hover:bg-slate-100 transition-colors"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-white/98 backdrop-blur-xl border-b border-slate-200 px-6 py-6 shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 text-base font-medium text-[#475569] hover:text-[#0F172A] border-b border-slate-100 last:border-b-0 transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href={demoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center w-full py-3 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#0E7490] transition-colors"
                >
                  Request Demo
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
