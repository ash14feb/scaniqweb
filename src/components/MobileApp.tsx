import { motion } from 'motion/react';
import { Smartphone, BarChart3, Gamepad2, CreditCard, Ticket } from 'lucide-react';

const features = [
  { icon: <BarChart3 className="w-5 h-5" />, text: "Real-time Revenue Tracking" },
  { icon: <Gamepad2 className="w-5 h-5" />, text: "Game Performance Monitoring" },
  { icon: <Smartphone className="w-5 h-5" />, text: "Remote Machine Control" },
  { icon: <CreditCard className="w-5 h-5" />, text: "Recharge Management" },
  { icon: <Ticket className="w-5 h-5" />, text: "Ticket Analytics" },
];

export default function MobileApp() {
  return (
    <section id="mobile-app" className="py-24 bg-[#0a0a12] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display leading-tight">
                Control Your Arcade <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#bc13fe]">
                  From Anywhere
                </span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Manage your entire operation with our powerful companion mobile app. 
                Get real-time insights, control machines remotely, and track revenue 
                on the go.
              </p>

              <ul className="space-y-4 mb-10">
                {features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 text-gray-300"
                  >
                    <div className="p-2 rounded-full bg-[#00f3ff]/10 text-[#00f3ff]">
                      {feature.icon}
                    </div>
                    <span className="font-medium">{feature.text}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="flex gap-4">
                <button className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors">
                  App Store
                </button>
                <button className="px-8 py-3 bg-transparent border border-white/20 text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                  Google Play
                </button>
              </div>
            </motion.div>
          </div>

          {/* Mobile Mockup */}
          <div className="lg:w-1/2 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, y: 50, rotate: 5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="w-[300px] h-[600px] bg-black border-8 border-gray-800 rounded-[3rem] overflow-hidden shadow-2xl relative">
                {/* Screen Content Placeholder */}
                <div className="absolute inset-0 bg-[#0f0f1a] flex flex-col">
                  <div className="h-8 bg-black w-full absolute top-0 left-0 z-20 flex justify-center">
                    <div className="w-32 h-6 bg-black rounded-b-xl" />
                  </div>
                  
                  {/* App UI Mockup */}
                  <div className="p-6 pt-12 flex-1 flex flex-col gap-4">
                    <div className="flex justify-between items-center mb-4">
                      <div className="w-8 h-8 rounded-full bg-gray-700" />
                      <div className="w-4 h-4 rounded-full bg-[#00f3ff]" />
                    </div>
                    
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-[#00f3ff]/20 to-[#bc13fe]/20 border border-white/10">
                      <div className="text-xs text-gray-400 mb-1">Total Revenue</div>
                      <div className="text-2xl font-bold text-white">₹ 1,24,500</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 aspect-square flex flex-col justify-center items-center">
                        <Gamepad2 className="text-[#00f3ff] mb-2" />
                        <span className="text-xs text-gray-400">Active Games</span>
                        <span className="text-lg font-bold">42</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 aspect-square flex flex-col justify-center items-center">
                        <Ticket className="text-[#bc13fe] mb-2" />
                        <span className="text-xs text-gray-400">Tickets</span>
                        <span className="text-lg font-bold">8.5k</span>
                      </div>
                    </div>

                    <div className="mt-auto p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold">System Status</span>
                        <span className="text-xs text-green-400">Online</span>
                      </div>
                      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div className="w-[90%] h-full bg-[#00f3ff]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-[#00f3ff]/20 to-[#bc13fe]/20 blur-[80px] rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
