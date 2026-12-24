const reasons = [
  {
    index: '01',
    title: 'Save up to ₹1,00,000',
    description:
      'Eliminate upfront and recurring physical RFID card investment using intelligent Magic Eye Sense technology.',
  },
  {
    index: '02',
    title: 'Reduce operational cost',
    description:
      'Cut manual cash handling, coin jams, and counter staffing overhead through automated cashless workflows.',
  },
  {
    index: '03',
    title: 'Offline + Online hybrid',
    description:
      'Continue gameplay seamlessly during internet outages and sync sales data automatically once reconnected.',
  },
  {
    index: '04',
    title: 'Built for Indian arcades',
    description:
      'Designed specifically for Indian malls, gaming zones, and FECs with INR billing, UPI workflows, and pan-India support.',
  },
];

const stats = [
  { value: '500+', label: 'Installations' },
  { value: '99.9%', label: 'System Uptime' },
  { value: '24/7', label: 'Operator Support' },
  { value: '100%', label: 'Secure Transactions' },
];

export default function WhyUs() {
  return (
    <section
      id="why-scanex"
      aria-labelledby="why-scanex-heading"
      className="py-20 md:py-28 bg-[#F5F7FA] border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-[600px] mb-12 md:mb-14">
          <p className="text-sm font-medium text-[#0E7490] mb-3">
            Proven Business Impact
          </p>
          <h2
            id="why-scanex-heading"
            className="font-display text-3xl md:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A] mb-3"
          >
            Why Choose SCANEX?
          </h2>
          <p className="text-base text-[#475569]">
            Reliable cashless infrastructure engineered to raise per-guest revenue while lowering everyday operating friction.
          </p>
        </div>

        {/* 4-Column Hairline Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-slate-200">
          {reasons.map((reason, idx) => (
            <div
              key={reason.index}
              className={`py-8 md:pr-8 border-b border-slate-200 ${
                idx > 0 ? 'lg:pl-8 lg:border-l lg:border-l-slate-200' : ''
              }`}
            >
              <div className="font-mono tabular-nums text-xs text-[#64748B] mb-5">
                {reason.index}
              </div>
              <h3 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
                {reason.title}
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Quantified Proof Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-14 pt-10 border-t border-slate-200">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-mono tabular-nums text-4xl md:text-[46px] font-semibold tracking-[-0.03em] text-[#0F172A]">
                {stat.value}
              </div>
              <div className="text-sm text-[#475569] mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
