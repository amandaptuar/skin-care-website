import React, { useState } from 'react';
import {
  ArrowRight,
  Menu,
  Phone,
  ShoppingCart,
  X,
} from 'lucide-react';
import { BRAND } from '../data/vrksaData';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const { route, navigate, totalItems, setBagOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', view: { name: 'home' } as const },
    { label: 'Shop', view: { name: 'shop' } as const },
    { label: 'About', view: { name: 'about' } as const },
    { label: 'Contact', view: { name: 'contact' } as const },
  ];

  return (
    <header className="sticky top-0 z-40 w-full shadow-2xs">
      {/* Main White/Ivory Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#244B3A]/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-14 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Logo */}
          <button
            onClick={() => navigate({ name: 'home' })}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <img src={BRAND.logoUrl} alt="VRKSA" className="h-8 sm:h-11 w-auto object-contain" />
          </button>

          {/* Center Inline Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.map((item) => {
              const active = route.name === item.view.name;
              return (
                <button
                  key={item.label}
                  onClick={() => navigate(item.view)}
                  className={`text-[15px] font-medium transition-colors cursor-pointer relative py-1 ${
                    active ? 'text-[#244B3A] font-semibold' : 'text-[#292B28] hover:text-[#244B3A]'
                  }`}
                >
                  {item.label}
                  {active && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#244B3A]" />}
                </button>
              );
            })}
          </nav>

          {/* Right Call Anytime + Cart + Circular Menu + Pill CTA */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Call Anytime Block */}
            <a href="tel:+918651413100" className="hidden lg:flex items-center gap-2.5 group">
              <span className="w-10 h-10 rounded-full bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center group-hover:bg-[#B69A65] group-hover:text-[#292B28] transition-colors">
                <Phone className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <span className="block text-[11px] text-[#292B28]/65">Call Anytime</span>
                <span className="block text-sm font-serif font-semibold text-[#292B28]">{BRAND.phone}</span>
              </div>
            </a>

            {/* Cart Icon with Floating Badge */}
            <button
              onClick={() => setBagOpen(true)}
              className="relative p-2 text-[#292B28] hover:text-[#244B3A] cursor-pointer"
              aria-label="Open Bag"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-[#244B3A] text-[#F7F4ED] text-[10px] font-bold flex items-center justify-center">
                {String(totalItems).padStart(2, '0')}
              </span>
            </button>

            {/* Circular Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden w-10 h-10 rounded-full bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center hover:bg-[#193629] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Pill CTA with Dark Circular Arrow Inside (Exact PureGlow Button Shape) */}
            <button
              onClick={() => navigate({ name: 'shop' })}
              className="hidden sm:inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-sm font-semibold hover:bg-[#193629] transition-all shadow-sm cursor-pointer"
            >
              <span>Shop Now</span>
              <span className="w-8 h-8 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Slide-out Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-80 max-w-[85vw] bg-[#F7F4ED] h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto z-10">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#244B3A]/15">
                <img src={BRAND.logoUrl} alt="VRKSA" className="h-9 object-contain" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-[#244B3A]/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-5 flex flex-col">
                {navLinks.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      navigate(item.view);
                      setMobileMenuOpen(false);
                    }}
                    className="text-left px-2 py-3.5 border-b border-[#244B3A]/10 text-base font-medium text-[#292B28] hover:text-[#244B3A] cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 space-y-3">
              <div className="p-4 rounded-2xl bg-[#244B3A] text-[#F7F4ED]">
                <p className="text-xs text-[#D4BF92] font-semibold">Confidence Meets Care</p>
                <p className="font-serif text-xl font-semibold mt-0.5">Clean Botanical Skincare</p>
                <button
                  onClick={() => {
                    navigate({ name: 'shop' });
                    setMobileMenuOpen(false);
                  }}
                  className="mt-3 w-full py-2.5 rounded-full bg-[#B69A65] text-[#292B28] text-xs font-bold cursor-pointer"
                >
                  Shop Collection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </header>
  );
};
