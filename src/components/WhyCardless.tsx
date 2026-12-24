import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/constants';

const benefits = [
  'Cut recurring costs on physical RFID cards',
  'Faster player transactions and shorter queues',
  'Higher customer retention and repeat visits',
  'Real-time sales tracking across every cabinet',
  'Zero cash leakage and token handling hassle',
  'Integrated loyalty bonuses and promotions',
];

const presets = [1000, 3000, 5000, 10000];
const COST_PER_CARD = 17;

export default function WhyCardless() {
  const [cardsPerMonth, setCardsPerMonth] = useState<number>(3000);

  const safeCards = Number.isFinite(cardsPerMonth) && cardsPerMonth >= 0 ? cardsPerMonth : 0;
  const monthlySavings = safeCards * COST_PER_CARD;
  const annualSavings = monthlySavings * 12;
  const threeYearSavings = annualSavings * 3;

  const claimHref = buildWhatsAppUrl(
    `Hello SCANEX, our arcade uses roughly ${safeCards.toLocaleString('en-IN')} RFID cards/month. According to your calculator we can save ₹${monthlySavings.toLocaleString('en-IN')}/month (₹${annualSavings.toLocaleString('en-IN')}/year). Please share a demo and quote.`
  );

  return (
    <section
      id="why-cardless"
      aria-labelledby="why-cardless-heading"
      className="py-20 md:py-28 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Narrative + Benefits */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#0E7490] mb-3">
                Economics of Cardless Gaming
              </p>
              <h2
                id="why-cardless-heading"
                className="font-display text-3xl md:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A] mb-5"
              >
                Why go cardless?
              </h2>
              <p className="text-base md:text-lg text-[#475569] leading-relaxed max-w-[54ch] mb-8">
                Powering your arcade with a modern cashless card system gives you measurable operational control, faster throughput, and higher spend per guest.
              </p>

              {/* Key Revenue Callout */}
              <div className="rounded-xl bg-[#F5F7FA] border border-slate-200 p-6 mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="font-mono tabular-nums text-4xl font-semibold text-[#0E7490] shrink-0">
                    +30%
                  </div>
                  <p className="text-sm md:text-[15px] text-[#334155] leading-relaxed">
                    Average increase in revenue reported by arcade operators after installing SCANEX cashless systems.
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Hairline Benefits List */}
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-0 border-t border-slate-200">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 py-4 border-b border-slate-200 text-sm md:text-[15px] text-[#334155]"
                >
                  <Check className="w-4 h-4 text-[#0E7490] shrink-0 mt-1" strokeWidth={2.2} />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Interactive Cost Saving Calculator */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl bg-[#F5F7FA] border border-slate-200 p-7 md:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0F172A]">
                    Cost Saving Calculator
                  </h3>
                  <span className="font-mono tabular-nums text-xs font-medium text-[#64748B] whitespace-nowrap">
                    ₹17 / card
                  </span>
                </div>
                <p className="text-sm text-[#475569] mb-8">
                  Enter the number of RFID cards issued every month to estimate your direct hardware cost savings.
                </p>

                {/* Input + Quick Presets */}
                <div className="mb-6">
                  <label
                    htmlFor="rfid-cards-input"
                    className="block text-sm font-medium text-[#0F172A] mb-2.5"
                  >
                    RFID Cards per Month
                  </label>
                  <input
                    id="rfid-cards-input"
                    type="number"
                    min={0}
                    max={100000}
                    step={100}
                    value={cardsPerMonth}
                    onChange={(e) => {
                      const val = e.target.value === '' ? 0 : Math.max(0, parseInt(e.target.value, 10) || 0);
                      setCardsPerMonth(val);
                    }}
                    className="w-full h-12 rounded-lg bg-white border border-slate-300 px-4 font-mono tabular-nums text-xl font-semibold text-[#0F172A] focus:border-[#0E7490] transition-colors"
                  />

                  <div className="mt-5 mb-3">
                    <input
                      type="range"
                      aria-label="Adjust monthly RFID cards"
                      min={500}
                      max={15000}
                      step={250}
                      value={Math.min(15000, Math.max(500, safeCards))}
                      onChange={(e) => setCardsPerMonth(Number(e.target.value))}
                      className="scanex-slider"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mt-4">
                    {presets.map((preset) => {
                      const active = safeCards === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setCardsPerMonth(preset)}
                          className={`px-3 py-1.5 rounded-md font-mono tabular-nums text-xs font-medium transition-colors duration-150 ${
                            active
                              ? 'bg-[#0E7490] text-white'
                              : 'bg-white border border-slate-200 text-[#475569] hover:border-slate-300 hover:text-[#0F172A]'
                          }`}
                        >
                          {preset.toLocaleString('en-IN')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Output Summary */}
                <div className="rounded-xl bg-white border border-slate-200 p-6 mt-6">
                  <div className="text-xs font-medium text-[#64748B] mb-1">
                    Estimated Monthly Savings ({safeCards.toLocaleString('en-IN')} × ₹17)
                  </div>
                  <div
                    aria-live="polite"
                    className="font-mono tabular-nums text-4xl md:text-[44px] font-semibold text-[#0F172A] tracking-[-0.02em]"
                  >
                    ₹{monthlySavings.toLocaleString('en-IN')}
                  </div>

                  <div className="grid grid-cols-2 gap-6 mt-6 pt-5 border-t border-slate-200">
                    <div>
                      <div className="text-xs text-[#64748B]">Annual Savings</div>
                      <div className="font-mono tabular-nums text-lg font-semibold text-[#0E7490] mt-1">
                        ₹{annualSavings.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#64748B]">3-Year Impact</div>
                      <div className="font-mono tabular-nums text-lg font-semibold text-[#0F172A] mt-1">
                        ₹{threeYearSavings.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={claimHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#0E7490] transition-colors duration-200"
                >
                  Claim This Saving on WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </a>
                <p className="text-xs text-[#64748B] text-center">
                  Estimated using an industry average RFID card replacement cost of ₹17 per card.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
