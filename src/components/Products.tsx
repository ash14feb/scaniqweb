import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X, Check } from 'lucide-react';

const products = [
  {
    name: "ScanIQ MagicEye Reader",
    image: "https://i.ibb.co/rGncy7CM/Whats-App-Image-2026-03-04-at-12-00-14-AM.jpg",
    description: "The flagship reader with Magic Eye technology for cardless operation.",
    color: "from-[#00f3ff] to-[#00f3ff]/50",
    features: [
      "Magic Eye Sense Technology",
      "Eliminates RFID Card Costs",
      "Cardless Offline Operation",
      "Wireless Connectivity",
      "Programmable LED Colors",
      "Universal Card Link Compatible"
    ]
  },
  {
    name: "Scan IQ Smart",
    image: "https://i.ibb.co/mrCQmVxf/Scan-IQMINI.png",
    description: "Compact, powerful, and perfect for smaller arcade cabinets.",
    color: "from-[#bc13fe] to-[#bc13fe]/50",
    features: [
      "Compact Design",
      "High-Speed Processing",
      "Vibrant Color Display",
      "Easy Installation",
      "Robust Security",
      "Multi-Game Support"
    ]
  },
  {
    name: "Scan IQ Mini",
    image: "https://i.ibb.co/GfvPv6TR/Scaniq-Mini.jpg",
    description: "Complete point-of-sale solution for seamless arcade management.",
    color: "from-[#00f3ff] to-[#bc13fe]",
    features: [
      "Ultra-Compact Footprint",
      "Cost-Effective Solution",
      "Reliable Performance",
      "Simple User Interface",
      "Quick Transaction Speed",
      "Durable Build Quality"
    ]
  },
  {
    name: "ULTRA SMART POS",
    image: "https://i.ibb.co/ksGFFDBb/image.png",
    description: "AI powered POS includes all round reporting module and lots more and easy to use and best UI of all",
    color: "from-[#bc13fe] to-[#00f3ff]",
    features: [
      "AI Powered Analytics",
      "Comprehensive Reporting Module",
      "Intuitive User Interface",
      "Real-time Inventory Tracking",
      "Multi-Branch Management",
      "Customer Loyalty Integration"
    ]
  }
];

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  return (
    <section id="products" className="py-24 bg-[#0a0a12]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
            Our <span className="text-[#bc13fe]">Premium Products</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Hardware designed for reliability, performance, and the future of gaming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative rounded-3xl overflow-hidden bg-[#1a1a2e] border border-white/5 hover:border-[#00f3ff]/30 transition-all duration-500 flex flex-col"
            >
              {/* Image Container */}
              <div className="h-48 overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-20 group-hover:opacity-40 transition-opacity z-10`} />
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-6 relative z-20 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-2 font-display text-white group-hover:text-[#00f3ff] transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 mb-4 text-sm line-clamp-3 flex-1">
                  {product.description}
                </p>
                
                <button 
                  onClick={() => setSelectedProduct(product)}
                  className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white hover:text-[#00f3ff] transition-colors group/btn mt-auto"
                >
                  View Details
                  <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#00f3ff]/20 rounded-3xl pointer-events-none transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-[#1a1a2e] border border-white/10 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="h-64 md:h-auto relative">
                  <div className={`absolute inset-0 bg-gradient-to-t ${selectedProduct.color} opacity-20 z-10`} />
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-4 font-display text-white">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-gray-300 mb-8 text-lg">
                    {selectedProduct.description}
                  </p>
                  
                  <h4 className="text-lg font-bold mb-4 text-[#00f3ff] uppercase tracking-wider">Key Features</h4>
                  <ul className="space-y-3">
                    {selectedProduct.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-300">
                        <div className="mt-1 p-1 rounded-full bg-[#00f3ff]/10 text-[#00f3ff]">
                          <Check className="w-3 h-3" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-8 border-t border-white/10">
                    <button 
                      onClick={() => window.open('https://wa.me/919986439557', '_blank')}
                      className="w-full py-4 bg-gradient-to-r from-[#00f3ff] to-[#bc13fe] rounded-xl text-white font-bold text-lg hover:shadow-[0_0_20px_rgba(188,19,254,0.4)] transition-all transform hover:scale-[1.02]"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
