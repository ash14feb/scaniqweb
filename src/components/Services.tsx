import { motion } from 'motion/react';
import { Settings, Wrench, Code, RefreshCw, GraduationCap } from 'lucide-react';

const services = [
  {
    icon: <Settings className="w-8 h-8 text-[#00f3ff]" />,
    title: "Installation",
    description: "Professional setup and configuration of all hardware and software."
  },
  {
    icon: <Wrench className="w-8 h-8 text-[#bc13fe]" />,
    title: "AMC Support",
    description: "Annual Maintenance Contracts to keep your systems running smoothly."
  },
  {
    icon: <Code className="w-8 h-8 text-[#00f3ff]" />,
    title: "Custom Integration",
    description: "Tailored solutions to fit your specific arcade layout and needs."
  },
  {
    icon: <RefreshCw className="w-8 h-8 text-[#bc13fe]" />,
    title: "Software Updates",
    description: "Regular updates to ensure you have the latest features and security."
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-[#00f3ff]" />,
    title: "Training & Deployment",
    description: "Comprehensive training for your staff on system operation."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a0a12] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] bg-[#00f3ff]/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[30%] h-[30%] bg-[#bc13fe]/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
            Our <span className="text-[#00f3ff]">Services</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We don't just sell products; we provide end-to-end support for your success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00f3ff]/30 hover:bg-white/10 transition-all group backdrop-blur-sm"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-xl w-fit group-hover:rotate-12 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 font-display text-white group-hover:text-[#00f3ff] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
