import { motion } from 'motion/react';
import { 
  Eye, 
  Wifi, 
  Ticket, 
  Palette, 
  Smartphone, 
  Scan, 
  Link, 
  Zap 
} from 'lucide-react';

const features = [
  {
    icon: <Eye className="w-8 h-8 text-[#00f3ff]" />,
    title: "Magic Eye Technology",
    description: "World’s first intelligent Magic Eye Sense technology that eliminates traditional RFID dependency."
  },
  {
    icon: <Zap className="w-8 h-8 text-[#bc13fe]" />,
    title: "Cardless Offline Gameplay",
    description: "World’s first ever offline cardless arcade system. Operate seamlessly without internet."
  },
  {
    icon: <Wifi className="w-8 h-8 text-[#00f3ff]" />,
    title: "Wireless",
    description: "Wireless card reader with optional single head magnetic swipe technology."
  },
  {
    icon: <Ticket className="w-8 h-8 text-[#bc13fe]" />,
    title: "e-Tickets",
    description: "Smart ticket counting animation with programmable flashing lights for enhanced engagement."
  },
  {
    icon: <Palette className="w-8 h-8 text-[#00f3ff]" />,
    title: "Color Code System",
    description: "LED color coding for age restriction, promotions, ticket mode, and operational status."
  },
  {
    icon: <Smartphone className="w-8 h-8 text-[#bc13fe]" />,
    title: "Touchscreen",
    description: "Full 2.8” HD color touch screen with auto orientation and smooth UI transitions."
  },
  {
    icon: <Scan className="w-8 h-8 text-[#00f3ff]" />,
    title: "RFID Sensor",
    description: "Advanced RFID sensor with ultra-fast read capability."
  },
  {
    icon: <Link className="w-8 h-8 text-[#bc13fe]" />,
    title: "UCL Compatibility",
    description: "Universal Card Link (UCL) compatibility across all ScanIQ models."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-[#0f0f1a] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#00f3ff]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#bc13fe]/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
            Revolutionizing <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#bc13fe]">Arcade Automation</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Experience the next generation of arcade management with our cutting-edge features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00f3ff]/50 hover:bg-white/10 transition-all group backdrop-blur-sm"
            >
              <div className="mb-4 p-3 bg-white/5 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 font-display group-hover:text-[#00f3ff] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
