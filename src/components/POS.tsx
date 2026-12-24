import { CreditCard, Ticket, Database, FileText, Layers, ArrowRight } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { GENERATED_ASSETS, buildWhatsAppUrl } from '../lib/constants';

const posModules = [
  {
    icon: CreditCard,
    title: 'Recharge Terminals',
    description: 'Fast, secure card top-ups, UPI payments, and automated bonus packs.',
  },
  {
    icon: Ticket,
    title: 'Ticket Redemption Integration',
    description: 'Unified counter workflow connecting player e-tickets straight to prize checkout.',
  },
  {
    icon: Database,
    title: 'Inventory Management',
    description: 'Monitor prize stock levels, low-stock alerts, and redemption margins live.',
  },
  {
    icon: FileText,
    title: 'Sales & AI Reports',
    description: 'Automated daily closures, GST-ready exports, and AI-assisted revenue insights.',
  },
  {
    icon: Layers,
    title: 'Multi-Branch Support',
    description: 'Control pricing, staff roles, and reporting across multiple malls from one console.',
  },
];

export default function POS() {
  const quoteHref = buildWhatsAppUrl(
    'Hello SCANEX, I would like a quote and demo for ULTRA SMART POS for our gaming zone.'
  );

  return (
    <section
      id="pos"
      aria-labelledby="pos-heading"
      className="py-20 md:py-28 bg-[#F5F7FA] border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: ULTRA SMART POS Visual Stage */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#0284C7] mb-3">
                ULTRA SMART POS
              </p>
              <h2
                id="pos-heading"
                className="font-display text-3xl md:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A] mb-4"
              >
                Integrated AI-Powered POS Solution
              </h2>
              <p className="text-base text-[#475569] leading-relaxed max-w-[54ch] mb-8">
                A complete financial and redemption command center with an all-round reporting module built to be fast, effortless for cashiers, and crystal clear for owners.
              </p>
            </div>

            <div className="aspect-[4/3] w-full rounded-2xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <ResilientImage
                src="https://i.ibb.co/ksGFFDBb/image.png"
                fallbackSrc={GENERATED_ASSETS.hardwareStudio}
                alt="SCANEX ULTRA SMART POS AI-powered arcade point of sale system"
                className="w-full h-full object-contain p-4"
              />
            </div>
          </div>

          {/* Right: Hairline Feature List + Quote CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <ul className="border-t border-slate-200">
              {posModules.map((module) => {
                const Icon = module.icon;
                return (
                  <li
                    key={module.title}
                    className="flex items-start gap-4 py-6 border-b border-slate-200"
                  >
                    <Icon className="w-5 h-5 text-[#0284C7] shrink-0 mt-1" strokeWidth={1.7} />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#0F172A] mb-1">
                        {module.title}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {module.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 rounded-2xl bg-white border border-slate-200 p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  Ready to upgrade your counter?
                </h3>
                <p className="text-sm text-[#475569] mt-1">
                  Get a tailored POS and reader quote for your floor size.
                </p>
              </div>
              <a
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
              >
                Contact Sales
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
