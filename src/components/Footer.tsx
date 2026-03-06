import { Linkedin, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a12] border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div>
            <a href="#" className="text-2xl font-bold tracking-tighter font-display mb-6 block">
              <span className="text-white">SCAN</span>
              <span className="text-[#00f3ff]">EX</span>
            </a>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Revolutionizing the arcade industry with cutting-edge cashless solutions and Magic Eye technology.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-[#00f3ff] hover:text-black transition-all text-gray-400">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-[#bc13fe] hover:text-white transition-all text-gray-400">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-red-600 hover:text-white transition-all text-gray-400">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 font-display">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#products" className="hover:text-[#00f3ff] transition-colors">Products</a></li>
              <li><a href="#mobile-app" className="hover:text-[#00f3ff] transition-colors">Mobile App</a></li>
              <li><a href="#services" className="hover:text-[#00f3ff] transition-colors">Services</a></li>
              <li><a href="#careers" className="hover:text-[#00f3ff] transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 font-display">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#00f3ff] mt-1 shrink-0" />
                <span>Bangalore, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#00f3ff] shrink-0" />
                <span>+91 9986439557</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#00f3ff] shrink-0" />
                <span>info@scanex.in</span>
              </li>
            </ul>
          </div>

          {/* Newsletter (Optional) */}
          <div>
            <h4 className="text-white font-bold mb-6 font-display">Stay Updated</h4>
            <p className="text-gray-400 mb-4 text-sm">
              Subscribe to our newsletter for the latest updates and offers.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white w-full focus:outline-none focus:border-[#00f3ff]"
              />
              <button className="bg-[#00f3ff] text-black px-4 py-2 rounded-lg font-bold hover:bg-[#00f3ff]/90 transition-colors">
                Go
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2026 SCANEX Cashless Systems. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
