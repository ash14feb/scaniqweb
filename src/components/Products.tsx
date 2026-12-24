import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X, Check } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { GENERATED_ASSETS, buildWhatsAppUrl } from '../lib/constants';

type ProductCategory = 'all' | 'readers' | 'pos';

interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  price?: string;
  originalPrice?: string;
  image: string;
  description: string;
  features: string[];
}

const products: ProductItem[] = [
  {
    id: 'scanex-mini',
    name: 'SCANEX Mini',
    category: 'readers',
    categoryLabel: 'Most Affordable Reader',
    price: '₹3,999',
    originalPrice: '₹4,999',
    image: 'https://i.ibb.co/GfvPv6TR/Scaniq-Mini.jpg',
    description:
      'India’s cheapest reliable gaming arcade POS reader with illuminated tap-to-play ring and fast RFID game start.',
    features: [
      'RFID Game Start',
      'Full POS System Integration',
      'Ultra-compact cabinet footprint',
      'Most affordable per-machine setup in India',
      'Sub-second transaction speed',
      'Durable commercial housing',
    ],
  },
  {
    id: 'scanex-gfx',
    name: 'SCANEX GFX',
    category: 'readers',
    categoryLabel: 'Smart LCD Reader',
    price: '₹5,999',
    originalPrice: '₹7,999',
    image: 'https://i.ibb.co/mrCQmVxf/Scan-IQMINI.png',
    description:
      'Best-value LCD gaming arcade POS reader featuring live price and balance displays with vibrant LED feedback.',
    features: [
      'RFID Game Start',
      'LCD Price Display',
      'LCD Balance Display',
      'Full POS System Integration',
      'Vibrant multi-color LED status ring',
      'Fast plug-and-play installation',
    ],
  },
  {
    id: 'magiceye-reader',
    name: 'SCANEX MagicEye™',
    category: 'readers',
    categoryLabel: 'Flagship Cardless Reader',
    price: '₹6,899',
    originalPrice: '₹12,000',
    image: 'https://i.ibb.co/rGncy7CM/Whats-App-Image-2026-03-04-at-12-00-14-AM.jpg',
    description:
      'World’s first Magic Eye Sense cardless reader with digital ticket reading, offline gameplay, and LCD displays.',
    features: [
      'Digital Ticket Reader',
      'RFID Game Start',
      'LCD Price Display',
      'LCD Balance Display',
      'Cardless offline gameplay mode',
      'Magic Eye Sense (saves ₹1 Lakh+ in RFID cards)',
      'Full POS System Integration',
    ],
  },
  {
    id: 'ultra-smart-pos',
    name: 'ULTRA SMART POS',
    category: 'pos',
    categoryLabel: 'AI-Powered POS System',
    price: 'Custom Quote',
    image: 'https://i.ibb.co/ksGFFDBb/image.png',
    description:
      'AI-powered arcade POS featuring an all-round reporting module, intuitive operator UI, and multi-branch control.',
    features: [
      'AI-powered sales and gameplay analytics',
      'Comprehensive financial reporting module',
      'Intuitive, fastest-in-class operator UI',
      'Real-time prize inventory tracking',
      'Multi-branch centralized management',
      'Customer loyalty and promotion engine',
    ],
  },
];

const filterTabs: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'readers', label: 'Card Readers' },
  { id: 'pos', label: 'POS Terminals' },
];

export default function Products() {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    if (selectedProduct) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProduct]);

  const visibleProducts =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="py-20 md:py-28 bg-[#F5F7FA] border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Header + Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-[620px]">
            <p className="text-sm font-semibold text-[#0E7490] mb-3">
              Hardware &amp; Transparent Pricing
            </p>
            <h2
              id="products-heading"
              className="font-display text-3xl md:text-[42px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A] mb-3"
            >
              Affordable Gaming Arcade POS Readers
            </h2>
            <p className="text-base text-[#475569]">
              Compare India’s best-value cashless arcade readers from ₹3,999 to ₹6,899, built for high-footfall malls, gaming zones, and FECs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter SCANEX hardware"
            className="inline-flex items-center p-1 rounded-lg bg-white border border-slate-200 self-start md:self-auto"
          >
            {filterTabs.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-md text-xs md:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all duration-200 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-[#F8FAFC] overflow-hidden border-b border-slate-100 flex items-center justify-center">
                <ResilientImage
                  src={product.image}
                  fallbackSrc={GENERATED_ASSETS.hardwareStudio}
                  alt={`${product.name} – ${product.categoryLabel}${product.price ? ` (${product.price})` : ''}`}
                  className="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-medium text-[#64748B] mb-1.5">
                  {product.categoryLabel}
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                  {product.name}
                </h3>

                {/* Real INR Pricing Display */}
                {product.price && (
                  <div className="flex items-baseline gap-2.5 mb-3">
                    <span className="font-mono tabular-nums text-xl font-bold text-[#0E7490]">
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="font-mono tabular-nums text-sm text-[#94A3B8] line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                )}

                <p className="text-sm text-[#475569] leading-relaxed mb-6 flex-1">
                  {product.description}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-slate-100 text-sm font-semibold text-[#0F172A] hover:text-[#0E7490] transition-colors cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Product Specification Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close product details"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/90 border border-slate-200 text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="bg-[#F8FAFC] min-h-[260px] md:min-h-full flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-slate-200">
                  <ResilientImage
                    src={selectedProduct.image}
                    fallbackSrc={GENERATED_ASSETS.hardwareStudio}
                    alt={selectedProduct.name}
                    className="w-full h-full max-h-[380px] object-contain"
                  />
                </div>

                <div className="p-7 md:p-9 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#0E7490] mb-2">
                      {selectedProduct.categoryLabel}
                    </div>
                    <h3
                      id="product-modal-title"
                      className="font-display text-2xl md:text-3xl font-bold text-[#0F172A] mb-2"
                    >
                      {selectedProduct.name}
                    </h3>
                    {selectedProduct.price && (
                      <div className="flex items-baseline gap-2.5 mb-4">
                        <span className="font-mono tabular-nums text-2xl font-bold text-[#0E7490]">
                          {selectedProduct.price}
                        </span>
                        {selectedProduct.originalPrice && (
                          <span className="font-mono tabular-nums text-sm text-[#94A3B8] line-through">
                            {selectedProduct.originalPrice}
                          </span>
                        )}
                      </div>
                    )}
                    <p className="text-sm md:text-[15px] text-[#475569] leading-relaxed mb-7">
                      {selectedProduct.description}
                    </p>

                    <h4 className="text-xs font-semibold text-[#0F172A] mb-3">
                      Key Specifications &amp; Features
                    </h4>
                    <ul className="border-t border-slate-200">
                      {selectedProduct.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 py-2.5 border-b border-slate-200 text-sm text-[#334155]"
                        >
                          <Check className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" strokeWidth={2.2} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello SCANEX, I would like to order or get a quote for ${selectedProduct.name}${selectedProduct.price ? ` (${selectedProduct.price})` : ''}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg bg-[#0E7490] text-white text-sm font-semibold hover:bg-[#0B5E75] transition-colors"
                    >
                      Enquire on WhatsApp
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(null)}
                      className="py-3 px-5 rounded-lg border border-slate-300 text-sm font-medium text-[#334155] hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Close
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
