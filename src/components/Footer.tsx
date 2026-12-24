import { useState, FormEvent } from 'react';
import { Linkedin, Instagram, Youtube, Mail, Phone, MapPin, Check } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  LOCATION_DISPLAY,
  PHONE_DISPLAY,
  SALES_EMAIL,
  buildWhatsAppUrl,
} from '../lib/constants';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer className="bg-[#F5F7FA] border-t border-slate-200 pt-16 pb-10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-slate-200">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              aria-label="SCANEX Arcade POS Solutions Home"
              className="inline-block mb-4"
            >
              <img
                src={BRAND_LOGO_URL}
                alt="SCANEX Arcade POS Solutions"
                className="h-11 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-[#475569] leading-relaxed max-w-[36ch] mb-6">
              SCANEX Cashless Systems delivers Magic Eye Sense cardless arcade readers, AI-powered POS terminals, and offline-first FEC infrastructure across India.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={buildWhatsAppUrl('Hello SCANEX, please share your LinkedIn profile and company deck.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SCANEX on LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#475569] hover:text-[#0E7490] hover:border-slate-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Hello SCANEX, please share your Instagram handle.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SCANEX on Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#475569] hover:text-[#0E7490] hover:border-slate-300 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Hello SCANEX, please share product demo videos on YouTube.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SCANEX on YouTube"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#475569] hover:text-[#0E7490] hover:border-slate-300 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-4">
              Platform
            </h4>
            <ul className="space-y-3 text-sm text-[#475569]">
              <li><a href="#products" className="hover:text-[#0F172A] transition-colors">Card Readers</a></li>
              <li><a href="#mobile-app" className="hover:text-[#0F172A] transition-colors">Mobile App</a></li>
              <li><a href="#pos" className="hover:text-[#0F172A] transition-colors">ULTRA SMART POS</a></li>
              <li><a href="#services" className="hover:text-[#0F172A] transition-colors">Services</a></li>
              <li><a href="/?view=digitalticket" className="hover:text-[#0F172A] transition-colors">Digital Ticket</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-4">
              Contact
            </h4>
            <ul className="space-y-3.5 text-sm text-[#475569]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
                <span>{LOCATION_DISPLAY}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0E7490] shrink-0" />
                <a
                  href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
                  className="font-mono tabular-nums hover:text-[#0F172A] transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#0E7490] shrink-0" />
                <a href={`mailto:${SALES_EMAIL}`} className="hover:text-[#0F172A] transition-colors">
                  {SALES_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Product Updates Column */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-4">
              Product Updates
            </h4>
            <p className="text-sm text-[#475569] mb-4">
              Receive hardware launch notes and FEC ROI benchmarks.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col gap-2.5">
              <div className="flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Work email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="you@arcade.com"
                  className="flex-1 min-w-0 h-10 rounded-lg bg-white border border-slate-300 px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0E7490]"
                />
                <button
                  type="submit"
                  className="h-10 px-4 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#0E7490] transition-colors shrink-0"
                >
                  Join
                </button>
              </div>
              {status === 'error' && (
                <p className="text-xs text-rose-600">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'subscribed' && (
                <p className="inline-flex items-center gap-1.5 text-xs text-emerald-700">
                  <Check className="w-3.5 h-3.5" />
                  Thanks — you are subscribed for SCANEX updates.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#64748B]">
          <p>© 2026 SCANEX Cashless Systems. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href="#faq" className="hover:text-[#0F172A] transition-colors">FAQ</a>
            <span aria-hidden="true">·</span>
            <a href="#careers" className="hover:text-[#0F172A] transition-colors">Careers</a>
            <span aria-hidden="true">·</span>
            <a href="/llms.txt" className="hover:text-[#0F172A] transition-colors">LLM Info</a>
            <span aria-hidden="true">·</span>
            <a href="/sitemap.xml" className="hover:text-[#0F172A] transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
