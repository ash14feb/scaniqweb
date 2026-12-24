import ResilientImage from './ResilientImage';
import { GENERATED_ASSETS } from '../lib/constants';

const services = [
  {
    number: '01',
    title: 'Installation',
    description:
      'End-to-end on-site mounting, wiring, network setup, and reader calibration across all arcade cabinets.',
  },
  {
    number: '02',
    title: 'AMC Support',
    description:
      'Annual Maintenance Contracts delivering rapid fault resolution, preventive audits, and uptime protection.',
  },
  {
    number: '03',
    title: 'Custom Arcade Integration',
    description:
      'Tailored hardware and software configuration matching your floor layout, legacy cabinets, and tariff logic.',
  },
  {
    number: '04',
    title: 'Software Updates',
    description:
      'Continuous feature releases, reporting enhancements, and security patches deployed smoothly.',
  },
  {
    number: '05',
    title: 'Training & Deployment',
    description:
      'Hands-on onboarding for cashiers, floor technicians, and supervisors so your launch runs without friction.',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 md:py-28 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Editorial Header + Service Photography */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-sm font-medium text-[#0E7490] mb-3">
              End-to-End Lifecycle Support
            </p>
            <h2
              id="services-heading"
              className="font-display text-3xl md:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A] mb-4"
            >
              Our Services
            </h2>
            <p className="text-base text-[#475569] leading-relaxed mb-8">
              From initial arcade floor planning to 24/7 post-launch maintenance, our Bangalore engineering team stands behind every installation.
            </p>

            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F5F7FA]">
              <ResilientImage
                src={GENERATED_ASSETS.serviceInstall}
                alt="SCANEX field engineer installing and calibrating a cashless reader on an arcade cabinet"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Editorial Numbered Hairline Service List */}
          <div className="lg:col-span-7 border-t border-slate-200">
            {services.map((service) => (
              <div
                key={service.number}
                className="grid sm:grid-cols-12 gap-3 sm:gap-6 py-7 border-b border-slate-200 items-baseline"
              >
                <div className="sm:col-span-2 font-mono tabular-nums text-xs font-medium text-[#0E7490]">
                  {service.number}.
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-xl font-semibold text-[#0F172A] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm md:text-[15px] text-[#475569] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
