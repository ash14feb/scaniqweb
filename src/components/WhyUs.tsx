import { motion } from 'motion/react';
import { ShieldCheck, TrendingUp, Globe, Users } from 'lucide-react';

const stats = [
  { label: "Installations", value: "500+", icon: <Users className="w-6 h-6 text-[#00f3ff]" /> },
  { label: "Uptime", value: "99.9%", icon: <TrendingUp className="w-6 h-6 text-[#bc13fe]" /> },
  { label: "Support", value: "24/7", icon: <ShieldCheck className="w-6 h-6 text-[#00f3ff]" /> },
  { label: "Secure", value: "100%", icon: <Globe className="w-6 h-6 text-[#bc13fe]" /> },
];

const reasons = [
  {
    title: "Save ₹1 Lakh",
    description: "Eliminate RFID card costs completely with our Magic Eye technology.",
    color: "bg-[#00f3ff]/10 border-[#00f3ff]/20 text-[#00f3ff]"
  },
  {
    title: "Reduce Costs",
    description: "Lower operational expenses with automated systems and less hardware.",
    color: "bg-[#bc13fe]/10 border-[#bc13fe]/20 text-[#bc13fe]"
  },
  {
    title: "Hybrid Capability",
    description: "Seamlessly switch between Online and Offline modes without downtime.",
    color: "bg-[#00f3ff]/10 border-[#00f3ff]/20 text-[#00f3ff]"
  },
  {
    title: "Indian Ecosystem",
    description: "Designed specifically for the unique needs of the Indian arcade market.",
    color: "bg-[#bc13fe]/10 border-[#bc13fe]/20 text-[#bc13fe]"
  }
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-[#0f0f1a] relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
            Why Choose <span className="text-[#00f3ff]">ScanIQ?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We deliver measurable results and cutting-edge innovation for your business.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl border ${reason.color} backdrop-blur-sm hover:scale-105 transition-transform duration-300`}
            >
              <h3 className="text-xl font-bold mb-3 font-display">{reason.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Counter */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <div className="text-4xl md:text-5xl font-bold font-display text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm uppercase tracking-widest text-gray-500">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
