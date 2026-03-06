import Header from './components/Header';
import Hero from './components/Hero';
import WhyCardless from './components/WhyCardless';
import Features from './components/Features';
import Products from './components/Products';
import WhyUs from './components/WhyUs';
import MobileApp from './components/MobileApp';
import POS from './components/POS';
import Services from './components/Services';
import Careers from './components/Careers';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white overflow-x-hidden selection:bg-[#00f3ff] selection:text-black">
      <Header />
      <main>
        <Hero />
        <WhyCardless />
        <Features />
        <Products />
        <WhyUs />
        <MobileApp />
        <POS />
        <Services />
        <Careers />
      </main>
      <Footer />
    </div>
  );
}
