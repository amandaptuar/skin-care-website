import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/vrksaData';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialConcern?: string;
}

export const ShopPage: React.FC<ShopPageProps> = ({ initialConcern }) => {
  const { navigate } = useStore();
  const [filter, setFilter] = useState<string>(initialConcern ?? 'all');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const tabs = [
    { id: 'all', label: 'All Essentials' },
    { id: 'brightness', label: 'Brightness & Glow' },
    { id: 'hydration', label: 'Deep Hydration' },
    { id: 'sun-protection', label: 'Sun & Tan Protection' },
    { id: 'oral-care', label: 'Oral Care' },
    { id: 'kits', label: 'Bundles & Trial Kit' },
  ];

  const filtered = PRODUCTS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'kits') return p.category === 'Ritual Kits';
    return p.concerns.includes(filter);
  }).sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div>
      {/* Shop Hero Banner with Full-Bleed Responsive Botanical Image (Mobile + Desktop) */}
      <section className="relative overflow-hidden min-h-[280px] sm:min-h-[360px] flex items-end md:items-center border-b border-[#244B3A]/10 bg-[#F7F4ED]">
        <img
          src="/images/hero-shop.jpg"
          alt="VRKSA Collection"
          className="absolute inset-0 w-full h-full object-cover object-[82%_center] md:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F4ED]/95 via-[#F7F4ED]/80 to-[#F7F4ED]/35 md:bg-gradient-to-r md:from-[#F7F4ED]/95 md:via-[#F7F4ED]/68 md:to-transparent" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-14 pt-14 pb-8 sm:py-16 relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244B3A] mb-1">
              <button onClick={() => navigate({ name: 'home' })} className="hover:underline cursor-pointer">
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]" />
              <span className="text-[#292B28]/70">Shop</span>
            </div>

            <div className="pt-1">
              <span className="eyebrow-script">Clean Botanical Care</span>
              <h1 className="font-serif text-[34px] sm:text-5xl lg:text-6xl font-medium text-[#292B28] mt-1.5">
                The VRKSA Collection
              </h1>
            </div>

            <p className="text-xs sm:text-base text-[#292B28]/80 max-w-xl">
              Botanical wisdom harmonized with clinical actives—crafted for radiant, balanced, everyday Indian skin.
            </p>
          </div>
        </div>
      </section>

      {/* Main Catalog Area */}
      <section className="bg-white py-14 sm:py-18">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 space-y-10">
          {/* Filter Tabs + Sort Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#244B3A]/10">
            <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setFilter(t.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                    filter === t.id
                      ? 'bg-[#244B3A] text-[#F7F4ED] shadow-sm'
                      : 'bg-[#F7F4ED] border border-[#244B3A]/12 text-[#292B28] hover:bg-[#EFE9DC]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 shrink-0 self-start md:self-auto">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#292B28]/60">Sort:</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="px-4 py-2.5 rounded-full bg-[#F7F4ED] border border-[#244B3A]/15 text-xs font-semibold text-[#292B28] outline-none"
              >
                <option value="featured">Featured Rituals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid: 1 product per row on mobile, 2 on tablet, 3 on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-9">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
