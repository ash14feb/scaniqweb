import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { GENERATED_ASSETS, buildWhatsAppUrl } from '../lib/constants';

const slides = [
  {
    src: 'https://i.ibb.co/rGncy7CM/Whats-App-Image-2026-03-04-at-12-00-14-AM.jpg',
    alt: 'SCANEX MagicEye Sense cardless arcade card reader hardware',
    label: 'MagicEye Reader',
  },
  {
    src: 'https://i.ibb.co/xqSSbS2k/Gemini-Generated-Image-wqgd1rwqgd1rwqgd.png',
    alt: 'SCANEX cashless gaming zone solution installed across modern arcade machines',
    label: 'Cardless Arcade Ecosystem',
  },
  {
    src: GENERATED_ASSETS.arcadeFloor,
    alt: 'Modern family entertainment center powered by SCANEX cashless infrastructure',
    label: 'Enterprise FEC Deployment',
  },
];

const proofMetrics = [
  { value: '500+', label: 'Installations across India' },
  { value: '99.9%', label: 'Operational uptime' },
  { value: '24/7', label: 'Technical & AMC support' },
  { value: 'Bangalore', label: 'Engineered in India' },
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
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const demoHref = buildWhatsAppUrl(
    'Hello SCANEX, I would like to request a demo of the MagicEye Sense Card Reader.'
  );
  const partnerHref = buildWhatsAppUrl(
    'Hello SCANEX, I am interested in becoming a distribution or integration partner.'
  );

  return (
    <section
      id="top"
      aria-label="SCANEX Cashless Systems showcase"
      className="relative min-h-[680px] h-[90svh] max-h-[920px] w-full flex flex-col justify-end overflow-hidden bg-slate-900"
    >
      {/* Full-Width Image Slider (100% image opacity) */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <ResilientImage
              src={slides[currentSlide].src}
              fallbackSrc={GENERATED_ASSETS.arcadeFloor}
              alt={slides[currentSlide].alt}
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Lighter, balanced scrim preserving photo brightness while ensuring crisp text readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/75 via-slate-950/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent"
        />
      </div>

      {/* Main Overlay Content */}
      <div className="relative z-20 w-full max-w-[1280px] mx-auto px-6 md:px-10 pt-28 pb-10 md:pb-14">
        <div className="max-w-[680px]">
          <p className="text-sm font-medium text-sky-300 mb-4 tracking-[0.02em]">
            SCANEX Cashless Systems · Bangalore, India
          </p>

          <h1 className="font-display font-semibold text-white leading-[1.06] tracking-[-0.03em] text-[clamp(2.2rem,4.4vw,3.65rem)] mb-5 drop-shadow-sm">
            The World’s First Magic Eye Sense Card Reader
          </h1>

          <p className="text-base md:text-lg text-slate-100 leading-relaxed max-w-[54ch] mb-8">
            Save <span className="font-mono tabular-nums font-semibold text-white">₹1 Lakh</span> in RFID card costs with offline-first cardless arcade readers engineered for Indian gaming zones, malls, and FECs.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={demoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#0284C7] text-white text-sm md:text-[15px] font-semibold hover:bg-[#0369A1] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm"
            >
              Request Demo
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={partnerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white/95 backdrop-blur-md text-[#0F172A] text-sm md:text-[15px] font-semibold hover:bg-white transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Become a Partner
            </a>
          </div>
        </div>

        {/* Bottom Hairline Proof Bar & Slider Controls */}
        <div className="mt-12 md:mt-16 pt-6 border-t border-white/25 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4">
            {proofMetrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-mono tabular-nums text-lg md:text-xl font-semibold text-white">
                  {metric.value}
                </div>
                <div className="text-xs text-slate-200 mt-0.5">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 shrink-0 self-start md:self-center">
            <div className="flex items-center gap-2" role="tablist" aria-label="Slide selection">
              {slides.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentSlide}
                  aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1 rounded-full transition-all duration-200 ${
                    idx === currentSlide
                      ? 'w-9 bg-sky-300'
                      : 'w-4 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={prevSlide}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/30 bg-slate-950/35 backdrop-blur-sm text-white hover:bg-slate-950/55 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={nextSlide}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/30 bg-slate-950/35 backdrop-blur-sm text-white hover:bg-slate-950/55 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
