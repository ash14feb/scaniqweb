import { Eye, Zap, Wifi, Ticket, Palette, Scan } from 'lucide-react';

const features = [
  {
    number: '01',
    icon: Eye,
    title: 'Magic Eye Technology',
    description:
      'World’s first intelligent Magic Eye Sense optical technology that eliminates ongoing dependency on physical RFID cards across high-traffic gaming floors.',
    featured: true,
  },
  {
    number: '02',
    icon: Zap,
    title: 'Cardless Offline Gameplay',
    description:
      'Engineered to operate seamlessly without an active internet connection. Keep mall basements and busy weekend peaks running with automatic cloud sync when online.',
    featured: true,
  },
  {
    number: '03',
    icon: Wifi,
    title: 'Wireless Connectivity',
    description:
      'Wireless card reader architecture with optional single-head magnetic swipe compatibility for effortless retrofitting.',
    featured: false,
  },
  {
    number: '04',
    icon: Ticket,
    title: 'e-Tickets',
    description:
      'Smart digital ticket counting animation with programmable flashing light feedback for stronger player engagement.',
    featured: false,
  },
  {
    number: '05',
    icon: Palette,
    title: 'Color Code System',
    description:
      'Dedicated LED color coding for age restrictions, active promotions, ticket payout mode, and live cabinet status.',
    featured: false,
  },
  {
    number: '06',
    icon: Scan,
    title: 'RFID Sensor',
    description:
      'Precision high-speed RFID reader module for instant hybrid card detection whenever legacy player cards are presented.',
    featured: false,
  },
];

export default function Features() {
  return (
    <section
      id="innovations"
      aria-labelledby="innovations-heading"
      className="py-20 md:py-28 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-[620px] mb-12 md:mb-14">
          <p className="text-sm font-medium text-[#0E7490] mb-3">
            Core Engineering
          </p>
          <h2
            id="innovations-heading"
            className="font-display text-3xl md:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A] mb-4"
          >
            Revolutionizing Arcade Automation
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            Built from the ground up to remove recurring card expenses, downtime risks, and slow counter queues.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.number}
                className={`rounded-2xl bg-[#F5F7FA] border border-slate-200 hover:border-slate-300 transition-colors duration-200 flex flex-col justify-between ${
                  feature.featured
                    ? 'lg:col-span-2 p-8 md:p-9 min-h-[240px]'
                    : 'lg:col-span-1 p-7 min-h-[220px]'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="font-mono tabular-nums text-xs font-medium text-[#64748B]">
                    {feature.number}.
                  </span>
                  <Icon
                    className={`${feature.featured ? 'w-6 h-6' : 'w-5 h-5'} text-[#0E7490]`}
                    strokeWidth={1.7}
                  />
                </div>

                <div>
                  <h3
                    className={`font-display font-semibold text-[#0F172A] mb-2.5 ${
                      feature.featured ? 'text-xl md:text-2xl' : 'text-lg'
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
