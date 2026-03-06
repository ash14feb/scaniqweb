import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Calculator, TrendingUp } from 'lucide-react';

const benefits = [
  "Cut Costs on RFID cards",
  "Faster player transactions",
  "Higher customer retention",
  "Real-time sales tracking",
  "No cash losses, no hassle",
  "Integrated loyalty and promotions"
];

export default function WhyCardless() {
  const [cardsPerMonth, setCardsPerMonth] = useState(3000);
  const costPerCard = 17;
  const savings = cardsPerMonth * costPerCard;

  return (
    <section className="py-24 bg-[#0f0f1a] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00f3ff]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
              Why go <span className="text-[#00f3ff]">cardless?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Power your arcade with a card system will give you many benefits.
            </p>

            <div className="bg-gradient-to-r from-[#00f3ff]/10 to-transparent border-l-4 border-[#00f3ff] p-6 mb-10 rounded-r-xl">
              <div className="flex items-start gap-4">
                <TrendingUp className="w-8 h-8 text-[#00f3ff] shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Revenue Boost</h3>
                  <p className="text-gray-300">
                    Operators report an average increase in revenue of <span className="text-[#00f3ff] font-bold text-xl">+30%</span> after installing Scanex.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#bc13fe] shrink-0" />
                  <span className="text-gray-300 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Calculator Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-[#1a1a2e] border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Calculator className="w-32 h-32 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-6 font-display text-white relative z-10">
                Cost Saving Calculator
              </h3>

              <div className="space-y-6 relative z-10">
                <div>
                  <label className="block text-gray-400 text-sm font-bold mb-2 uppercase tracking-wider">
                    RFID Cards / Month
                  </label>
                  <input
                    type="number"
                    value={cardsPerMonth}
                    onChange={(e) => setCardsPerMonth(Number(e.target.value))}
                    className="w-full bg-[#0f0f1a] border border-white/20 rounded-xl px-4 py-3 text-white text-lg focus:outline-none focus:border-[#00f3ff] transition-colors"
                  />
                </div>

                <div className="p-6 bg-gradient-to-br from-[#00f3ff]/20 to-[#bc13fe]/20 rounded-2xl border border-white/10 text-center">
                  <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-2">
                    Estimated Monthly Savings
                  </p>
                  <div className="text-4xl md:text-5xl font-bold text-white font-display">
                    ₹ {savings.toLocaleString('en-IN')}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    Based on average card cost of ₹17
                  </p>
                </div>

                <p className="text-center text-gray-500 text-sm">
                  * Actual savings may vary based on operational scale.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
