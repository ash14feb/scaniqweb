import { motion } from 'motion/react';
import { Monitor, CreditCard, Database, FileText, Layers, Ticket } from 'lucide-react';

const posFeatures = [
  {
    icon: <CreditCard className="w-10 h-10 text-[#00f3ff]" />,
    title: "Recharge Terminals",
    description: "Fast and secure card recharge stations."
  },
  {
    icon: <Ticket className="w-10 h-10 text-[#bc13fe]" />,
    title: "Ticket Redemption",
    description: "Integrated redemption management system."
  },
  {
    icon: <Database className="w-10 h-10 text-[#00f3ff]" />,
    title: "Inventory Management",
    description: "Track prizes and stock levels in real-time."
  },
  {
    icon: <FileText className="w-10 h-10 text-[#bc13fe]" />,
    title: "Sales Reports",
    description: "Detailed financial and operational reporting."
  },
  {
    icon: <Layers className="w-10 h-10 text-[#00f3ff]" />,
    title: "Multi-branch Support",
    description: "Manage multiple locations from a single dashboard."
  }
];

export default function POS() {
  return (
    <section id="pos" className="py-24 bg-[#0f0f1a] relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
            Integrated <span className="text-[#bc13fe]">POS Solution</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A complete ecosystem for managing your arcade's finances and operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-[#1a1a2e] border border-white/5 hover:border-[#bc13fe]/50 hover:bg-[#bc13fe]/5 transition-all group"
            >
              <div className="mb-6 p-4 bg-black/30 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300 border border-white/5">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 font-display text-white group-hover:text-[#bc13fe] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
          
          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gradient-to-br from-[#00f3ff]/10 to-[#bc13fe]/10 border border-white/10 flex flex-col justify-center items-center text-center"
          >
            <h3 className="text-2xl font-bold mb-4 font-display text-white">
              Ready to Upgrade?
            </h3>
            <p className="text-gray-400 mb-6">
              Get a custom quote for your arcade today.
            </p>
            <button className="px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors w-full">
              Contact Sales
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
