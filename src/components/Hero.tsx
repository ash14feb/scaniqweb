import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

const images = [
  "https://i.ibb.co/rGncy7CM/Whats-App-Image-2026-03-04-at-12-00-14-AM.jpg",
  "https://i.ibb.co/xqSSbS2k/Gemini-Generated-Image-wqgd1rwqgd1rwqgd.png"
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleWhatsApp = () => {
    window.open('https://wa.me/919986439557', '_blank');
  };

  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f1a]/30 via-[#0f0f1a]/60 to-[#0f0f1a] z-10" />
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage}
            src={images[currentImage]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            alt="ScanIQ Hero Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
            <Sparkles className="w-4 h-4 text-[#00f3ff]" />
            <span className="text-sm font-medium text-gray-300">The Future of Arcade Tech</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight font-display">
            The World’s First <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] via-white to-[#bc13fe] neon-text-blue">
              Magic Eye Sense
            </span>{' '}
            Card Reader
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Save <span className="text-[#00f3ff] font-bold">₹1 Lakh</span> in RFID Card Costs with our revolutionary cardless technology.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={handleWhatsApp}
              className="px-8 py-4 bg-[#00f3ff] text-black font-bold rounded-full hover:bg-[#00f3ff]/90 transition-all transform hover:scale-105 flex items-center gap-2 shadow-[0_0_20px_rgba(0,243,255,0.4)]"
            >
              Request Demo <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={handleWhatsApp}
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              Become a Partner
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-400 uppercase tracking-widest">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#00f3ff] to-transparent" />
      </motion.div>
    </section>
  );
}
