import { useState } from 'react';
import {
  BarChart3,
  Gamepad2,
  Smartphone,
  CreditCard,
  Ticket,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { BRAND_LOGO_URL, buildWhatsAppUrl } from '../lib/constants';

type AppTab = 'overview' | 'machines' | 'tickets';

const capabilities = [
  {
    icon: BarChart3,
    title: 'Real-time revenue tracking',
    description: 'Monitor gross collections across counters, kiosks, and branches live.',
  },
  {
    icon: Gamepad2,
    title: 'Game performance monitoring',
    description: 'Rank top-earning cabinets and identify idle hardware immediately.',
  },
  {
    icon: Smartphone,
    title: 'Remote machine control',
    description: 'Pause, restart, or adjust game pricing straight from your phone.',
  },
  {
    icon: CreditCard,
    title: 'Recharge management',
    description: 'Track digital top-ups, bonus packages, and cashier shift logs.',
  },
  {
    icon: Ticket,
    title: 'Ticket analytics',
    description: 'Audit e-ticket payouts, redemption ratios, and prize stock velocity.',
  },
];

const machineRows = [
  { name: 'Speed Racer Twin', status: 'Active', plays: '184', revenue: '₹14,720' },
  { name: 'Air Hockey Pro', status: 'Active', plays: '242', revenue: '₹12,100' },
  { name: 'VR Arena Pod 02', status: 'Active', plays: '96', revenue: '₹24,000' },
  { name: 'Claw Station B', status: 'Offline Sync', plays: '118', revenue: '₹5,900' },
];

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState<AppTab>('overview');

  const demoHref = buildWhatsAppUrl(
    'Hello SCANEX, I would like a live walkthrough of the Companion Mobile App for arcade owners.'
  );

  return (
    <section
      id="mobile-app"
      aria-labelledby="mobile-app-heading"
      className="py-20 md:py-28 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Capabilities Copy */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#0E7490] mb-3">
              Companion Mobile App
            </p>
            <h2
              id="mobile-app-heading"
              className="font-display text-3xl md:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A] mb-5"
            >
              Control Your Arcade From Anywhere
            </h2>
            <p className="text-base md:text-lg text-[#475569] leading-relaxed max-w-[54ch] mb-8">
              Designed for owners and floor managers to track collections, supervise machines, and balance ticket inventories in real time from iOS and Android.
            </p>

            <ul className="border-t border-slate-200 mb-9">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 py-4 border-b border-slate-200"
                  >
                    <Icon className="w-5 h-5 text-[#0E7490] shrink-0 mt-0.5" strokeWidth={1.7} />
                    <div>
                      <div className="text-sm md:text-[15px] font-semibold text-[#0F172A]">
                        {item.title}
                      </div>
                      <div className="text-sm text-[#475569] mt-0.5">
                        {item.description}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#0E7490] transition-colors"
              >
                Request App Demo
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/?view=digitalticket"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-300 text-sm font-medium text-[#334155] hover:bg-slate-50 transition-colors"
              >
                Sample Digital Ticket
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Sleek Dark Bezel Phone Hosting Light-Mode App UI */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[344px] rounded-[2.6rem] bg-[#0F172A] p-3 shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
              <div className="rounded-[2rem] bg-[#F8FAFC] overflow-hidden flex flex-col min-h-[540px]">
                {/* Phone Top Bar */}
                <div className="px-5 pt-5 pb-3 flex items-center justify-between bg-white border-b border-slate-200">
                  <div>
                    <img
                      src={BRAND_LOGO_URL}
                      alt="SCANEX"
                      className="h-5 w-auto object-contain mb-0.5"
                    />
                    <div className="text-[11px] text-[#64748B]">Indiranagar FEC · Sample Preview</div>
                  </div>
                  <div className="font-mono tabular-nums text-[11px] text-[#475569]">
                    Today
                  </div>
                </div>

                {/* Interactive App Tabs */}
                <div
                  role="tablist"
                  aria-label="Mobile app preview screens"
                  className="grid grid-cols-3 gap-1 p-1 mx-4 mt-4 rounded-lg bg-slate-200/70"
                >
                  {(['overview', 'machines', 'tickets'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-1.5 rounded-md text-xs font-medium capitalize transition-colors ${
                        activeTab === tab
                          ? 'bg-white text-[#0F172A] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* App Screen Body */}
                <div className="p-4 flex-1 flex flex-col gap-3.5">
                  {activeTab === 'overview' && (
                    <>
                      <div className="rounded-xl bg-white border border-slate-200 p-4">
                        <div className="text-xs text-[#64748B] mb-1">Daily Gross Revenue</div>
                        <div className="font-mono tabular-nums text-3xl font-semibold text-[#0F172A]">
                          ₹1,24,500
                        </div>
                        <div className="text-xs font-semibold text-[#0E7490] mt-1.5">
                          +28.4% vs last Saturday
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-white border border-slate-200 p-4">
                          <div className="text-xs text-[#64748B]">Active Games</div>
                          <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A] mt-1">
                            42
                          </div>
                        </div>
                        <div className="rounded-xl bg-white border border-slate-200 p-4">
                          <div className="text-xs text-[#64748B]">e-Tickets</div>
                          <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A] mt-1">
                            8.5k
                          </div>
                        </div>
                      </div>

                      {/* Clean Mini Revenue Bars */}
                      <div className="rounded-xl bg-white border border-slate-200 p-4 mt-auto">
                        <div className="flex items-center justify-between text-xs text-[#64748B] mb-3">
                          <span>Hourly Play Volume</span>
                          <span className="font-mono tabular-nums font-medium text-[#0F172A]">Peak 7 PM</span>
                        </div>
                        <div className="grid grid-cols-7 gap-1.5 items-end h-20">
                          {[35, 48, 52, 68, 84, 100, 74].map((height, idx) => (
                            <div
                              key={idx}
                              style={{ height: `${height}%` }}
                              className={`rounded-sm ${
                                idx === 5 ? 'bg-[#0E7490]' : 'bg-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex justify-between text-[10px] font-mono text-[#64748B] mt-2">
                          <span>2 PM</span>
                          <span>5 PM</span>
                          <span>8 PM</span>
                        </div>
                      </div>
                    </>
                  )}

                  {activeTab === 'machines' && (
                    <div className="rounded-xl bg-white border border-slate-200 divide-y divide-slate-100 overflow-hidden">
                      {machineRows.map((row) => (
                        <div key={row.name} className="p-3.5 flex items-center justify-between gap-2">
                          <div>
                            <div className="text-xs font-semibold text-[#0F172A]">{row.name}</div>
                            <div className="text-[11px] text-[#64748B] mt-0.5">
                              {row.plays} plays · {row.status}
                            </div>
                          </div>
                          <div className="font-mono tabular-nums text-xs font-semibold text-[#0E7490]">
                            {row.revenue}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'tickets' && (
                    <>
                      <div className="rounded-xl bg-white border border-slate-200 p-4">
                        <div className="text-xs text-[#64748B] mb-1">Issued Today</div>
                        <div className="font-mono tabular-nums text-3xl font-semibold text-[#0F172A]">
                          8,540
                        </div>
                        <div className="text-xs text-[#64748B] mt-1">
                          Redeemed: <span className="font-mono tabular-nums font-medium text-[#0F172A]">6,210 (72.7%)</span>
                        </div>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#475569]">Plush Toy Tier A</span>
                          <span className="font-mono tabular-nums font-medium text-[#0F172A]">18 left</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#475569]">Bluetooth Speaker</span>
                          <span className="font-mono tabular-nums font-medium text-[#0F172A]">6 left</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#475569]">Arcade Keychains</span>
                          <span className="font-mono tabular-nums font-medium text-[#0F172A]">142 left</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
