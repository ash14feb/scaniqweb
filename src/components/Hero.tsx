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
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-[#0f0f1a]">
      {/* Full Width Image Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage}
            src={images[currentImage]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            alt="SCANEX Hero Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Subtle Overlay for text readability */}
        <div className="absolute inset-0 bg-black/50 z-10" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8">
            <Sparkles className="w-4 h-4 text-[#00f3ff]" />
            <span className="text-sm font-medium text-white">The Future of Arcade Tech</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight font-display text-white drop-shadow-lg">
            The World’s First <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] via-white to-[#bc13fe] neon-text-blue">
              Magic Eye Sense
            </span>{' '}
            Card Reader
          </h1>
          
          <p className="text-lg md:text-xl text-gray-100 mb-10 max-w-2xl mx-auto drop-shadow-md">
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
              className="px-8 py-4 bg-black/30 border border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              Become a Partner
            </button>
          </div>
        </motion.div>
      </div>

      {/* Slider Indicators */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex gap-2 z-30">
        {images.map((_, idx) => (
            <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentImage ? "bg-[#00f3ff] w-8" : "bg-white/50"
                }`}
            />
        ))}
      </div>
    </section>
  );
}
