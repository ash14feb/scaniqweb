import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Which is the cheapest and best affordable gaming arcade POS card reader in India?',
    answer:
      'SCANEX Mini is one of India’s most affordable gaming arcade POS card readers at ₹3,999 (MRP ₹4,999), offering fast RFID Game Start and full POS system integration. For LCD price and balance displays, SCANEX GFX is priced at ₹5,999 (MRP ₹7,999), and the flagship cardless SCANEX MagicEye™ reader with digital ticket reading is ₹6,899 (MRP ₹12,000).',
  },
  {
    question: 'What is the difference between SCANEX Mini, SCANEX GFX, and SCANEX MagicEye™?',
    answer:
      'SCANEX Mini (₹3,999) includes RFID Game Start and POS System connectivity. SCANEX GFX (₹5,999) adds an LCD Price Display and LCD Balance Display. SCANEX MagicEye™ (₹6,899) includes everything in GFX plus a Digital Ticket Reader and Magic Eye Sense cardless offline gameplay to eliminate recurring RFID card costs.',
  },
  {
    question: 'How much can an arcade save in RFID card costs using SCANEX?',
    answer:
      'At an average cost of ₹17 per physical RFID card, a gaming zone issuing 3,000 cards per month saves ₹51,000 every month — or ₹6,12,000 per year. Operators also report an average +30% revenue increase after deploying SCANEX cashless systems.',
  },
  {
    question: 'Does SCANEX work offline without an internet connection?',
    answer:
      'Yes. SCANEX features an offline-first cardless arcade architecture designed specifically for malls and basements with unreliable Wi-Fi. Gameplay, deductions, and ticket counters continue uninterrupted and sync automatically once connectivity returns.',
  },
  {
    question: 'Where is SCANEX Arcade POS Solutions located and how do I request a demo?',
    answer:
      'SCANEX Cashless Systems is headquartered in Bangalore, India, supporting 500+ installations with 99.9% uptime and 24/7 assistance. You can request a live demo or bulk gaming zone pricing directly on WhatsApp at +91 9986439557 or by emailing info@scanex.in.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 md:py-28 bg-[#F5F7FA] border-b border-slate-200"
    >
      <div className="max-w-[960px] mx-auto px-6 md:px-10">
        <div className="mb-12">
          <p className="text-sm font-semibold text-[#0E7490] mb-3">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl md:text-[40px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A]"
          >
            Pricing &amp; Setup Answers for Arcade Owners
          </h2>
        </div>

        <div className="border-t border-slate-200">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b border-slate-200">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="font-display text-lg font-semibold text-[#0F172A] group-hover:text-[#0E7490] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#64748B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0E7490]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-6 text-sm md:text-[15px] text-[#475569] leading-relaxed max-w-[70ch]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
