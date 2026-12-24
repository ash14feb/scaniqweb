import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { GENERATED_ASSETS, HERO_BANNER_URL, buildWhatsAppUrl } from '../lib/constants';

const slides = [
  {
    src: HERO_BANNER_URL,
    alt: 'SCANEX Three Smart Solutions: SCANEX Mini ₹2,999, SCANEX GFX ₹4,999, and SCANEX MagicEye ₹6,500 – Best Affordable Gaming Arcade POS Card Readers in India',
    label: 'Lineup & Pricing',
    fit: 'contain' as const,
    stageBg: 'bg-[#040614]',
  },
  {
    src: 'https://i.ibb.co/rGncy7CM/Whats-App-Image-2026-03-04-at-12-00-14-AM.jpg',
    alt: 'SCANEX MagicEye Sense cardless arcade card reader hardware',
    label: 'MagicEye Reader',
    fit: 'cover' as const,
    stageBg: 'bg-slate-900',
  },
  {
    src: 'https://i.ibb.co/xqSSbS2k/Gemini-Generated-Image-wqgd1rwqgd1rwqgd.png',
    alt: 'SCANEX affordable cashless gaming zone solution installed across modern arcade machines',
    label: 'Cardless Arcade Ecosystem',
    fit: 'cover' as const,
    stageBg: 'bg-slate-900',
  },
  {
    src: GENERATED_ASSETS.arcadeFloor,
    alt: 'Modern family entertainment center powered by SCANEX cashless arcade POS infrastructure',
    label: 'Enterprise FEC Deployment',
    fit: 'cover' as const,
    stageBg: 'bg-slate-900',
  },
];

const proofMetrics = [
  { value: '₹2,999', label: 'Starting reader price' },
  { value: '500+', label: 'Installations across India' },
  { value: '99.9%', label: 'Operational uptime' },
  { value: '24/7', label: 'Technical & AMC support' },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const demoHref = buildWhatsAppUrl(
    'Hello SCANEX, I would like a demo and best price quote for your gaming arcade POS card readers (Mini ₹2,999 / GFX ₹4,999 / MagicEye ₹6,500).'
  );
  const partnerHref = buildWhatsAppUrl(
    'Hello SCANEX, I am interested in becoming a distribution or integration partner.'
  );

  const activeSlide = slides[currentSlide];

  return (
    <section
      id="top"
      aria-label="SCANEX Best Gaming Arcade POS Card Readers Showcase"
      className="pt-[72px] bg-white border-b border-slate-200"
    >
      {/* Full-Width Unobstructed Image Slider */}
      <div
        className={`relative w-full aspect-[16/9] max-h-[620px] min-h-[260px] overflow-hidden transition-colors duration-300 ${activeSlide.stageBg}`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full flex items-center justify-center"
          >
            <ResilientImage
              src={activeSlide.src}
              fallbackSrc={GENERATED_ASSETS.arcadeFloor}
              alt={activeSlide.alt}
              loading="eager"
              className={`w-full h-full ${
                activeSlide.fit === 'contain' ? 'object-contain' : 'object-cover object-center'
              }`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Left/Right Slider Controls */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={prevSlide}
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/60 hover:bg-slate-950/85 border border-white/25 text-white backdrop-blur-sm transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={nextSlide}
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/60 hover:bg-slate-950/85 border border-white/25 text-white backdrop-blur-sm transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicator Bar */}
        <div
          className="absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/55 backdrop-blur-sm border border-white/15"
          role="tablist"
          aria-label="Hero slide selection"
        >
          {slides.map((slide, idx) => (
            <button
              key={slide.label}
              type="button"
              role="tab"
              aria-selected={idx === currentSlide}
              aria-label={`Show slide ${idx + 1}: ${slide.label}`}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                idx === currentSlide
                  ? 'w-8 bg-white'
                  : 'w-2.5 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Crisp Light Editorial Hero Statement, CTAs & Proof Strip */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-10 md:py-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-[720px]">
            <p className="text-sm font-semibold text-[#0E7490] mb-2.5">
              Most Affordable Arcade Cashless System in India · Bangalore
            </p>
            <h1 className="font-display font-bold text-[#0F172A] leading-[1.08] tracking-[-0.03em] text-[clamp(2rem,3.8vw,3.15rem)] mb-4">
              Best &amp; Most Affordable Gaming Arcade POS Card Readers
            </h1>
            <p className="text-base md:text-lg text-[#475569] leading-relaxed max-w-[60ch]">
              Upgrade any gaming zone or FEC starting at{' '}
              <span className="font-mono tabular-nums font-semibold text-[#0F172A]">₹2,999</span>. Choose SCANEX Mini, GFX, or the world’s first Magic Eye Sense cardless reader to save{' '}
              <span className="font-mono tabular-nums font-semibold text-[#0F172A]">₹1 Lakh+</span> in RFID card costs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href={demoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#0E7490] text-white text-sm md:text-[15px] font-semibold hover:bg-[#0B5E75] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Request Demo
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={partnerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white border border-slate-300 text-[#0F172A] text-sm md:text-[15px] font-semibold hover:bg-slate-50 hover:border-slate-400 transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Become a Partner
            </a>
          </div>
        </div>

        {/* Clean 4-Column Proof Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-5 mt-9 pt-7 border-t border-slate-200">
          {proofMetrics.map((metric) => (
            <div key={metric.label}>
              <div className="font-mono tabular-nums text-xl md:text-2xl font-bold text-[#0F172A]">
                {metric.value}
              </div>
              <div className="text-xs md:text-sm text-[#64748B] mt-0.5">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
