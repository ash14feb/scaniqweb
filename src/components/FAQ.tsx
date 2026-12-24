import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is the SCANEX MagicEye Sense Card Reader?',
    answer:
      'SCANEX MagicEye Reader is the world’s first arcade card reader powered by intelligent Magic Eye Sense technology. It eliminates recurring physical RFID card expenses, works in both offline and online hybrid modes, supports wireless connectivity with optional single-head magnetic swipe, programmable LED color codes, and animated e-ticket counting.',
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
    question: 'What is ULTRA SMART POS by SCANEX?',
    answer:
      'ULTRA SMART POS is an AI-powered point-of-sale system built for Indian arcades and family entertainment centers (FECs). It combines recharge terminals, ticket redemption checkout, prize inventory tracking, automated financial reporting, multi-branch control, and customer loyalty campaigns in one streamlined interface.',
  },
  {
    question: 'Where is SCANEX Cashless Systems located and how do I request a demo?',
    answer:
      'SCANEX Cashless Systems is headquartered in Bangalore, India, supporting 500+ installations with 99.9% uptime and 24/7 assistance. You can request a live demo or partnership directly on WhatsApp at +91 9986439557 or by emailing info@scanex.in.',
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
          <p className="text-sm font-medium text-[#0284C7] mb-3">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl md:text-[40px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0F172A]"
          >
            Answers for Arcade Owners & Partners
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
                  <span className="font-display text-lg font-medium text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#64748B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0284C7]' : ''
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
