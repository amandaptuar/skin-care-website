import React, { useState } from 'react';
import { Calendar, Check, ChevronRight, Clock, Facebook, Instagram, Mail, Phone, Send, Youtube } from 'lucide-react';
import { BRAND, JOURNAL_ARTICLES, PRODUCTS, VRKSA_POLICIES } from '../data/vrksaData';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the VRKSA Beauty Fan Club!');
  };

  return (
    <footer className="bg-[#232522] text-[#F7F4ED]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 sm:pt-20 pb-12 sm:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Brand + Beauty Fan Club Newsletter + Social Buttons */}
          <div className="lg:col-span-4 space-y-5 flex flex-col items-center text-center lg:items-start lg:text-left">
            <img
              src={BRAND.footerLogoUrl}
              alt="VRKSA Skincare"
              className="h-11 w-auto object-contain brightness-0 invert mx-auto lg:mx-0"
            />
            <div>
              <p className="font-serif text-lg font-medium text-[#D4BF92]">Sign-up the beauty fan club today</p>
              <p className="text-sm text-[#D8D8D4] leading-relaxed max-w-sm mt-1 mx-auto lg:mx-0">
                Subscribe to our mailing list to be notified about news, collections and special offers.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="relative w-full max-w-sm mx-auto lg:mx-0">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full h-12 pl-4 pr-12 rounded-md bg-[#343632] border border-white/10 text-sm text-white placeholder:text-white/55 outline-none focus:border-[#B69A65]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-1.5 top-1.5 w-9 h-9 rounded-md flex items-center justify-center text-[#F7F4ED] hover:text-[#B69A65] cursor-pointer"
              >
                {subscribed ? <Check className="w-4 h-4 text-[#A9B7A0]" /> : <Send className="w-4 h-4" />}
              </button>
            </form>

            <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-1">
              <a
                href={BRAND.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-md bg-[#343632] hover:bg-[#244B3A] flex items-center justify-center text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={BRAND.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-md bg-[#343632] hover:bg-[#244B3A] flex items-center justify-center text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND.socials.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-md bg-[#343632] hover:bg-[#244B3A] flex items-center justify-center text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-md bg-[#343632] hover:bg-[#244B3A] flex items-center justify-center text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right 8 Columns */}
          <div className="lg:col-span-8 space-y-10">
            <div className="grid sm:grid-cols-3 gap-6 pb-8 border-b border-white/10">
              <a href="tel:+918651413100" className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-3.5 group">
                <span className="w-12 h-12 rounded-lg bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0 group-hover:bg-[#B69A65] group-hover:text-[#292B28] transition-colors">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-serif text-lg font-medium text-white">Share With Us</p>
                  <p className="text-xs text-[#D8D8D4] mt-0.5">{BRAND.phone}</p>
                </div>
              </a>

              <a href={`mailto:${BRAND.email}`} className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-3.5 group">
                <span className="w-12 h-12 rounded-lg bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0 group-hover:bg-[#B69A65] group-hover:text-[#292B28] transition-colors">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-serif text-lg font-medium text-white">Send Us A Mail</p>
                  <p className="text-xs text-[#D8D8D4] mt-0.5">{BRAND.email}</p>
                </div>
              </a>

              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-3.5">
                <span className="w-12 h-12 rounded-lg bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-serif text-lg font-medium text-white">Free Shipping</p>
                  <p className="text-xs text-[#D8D8D4] mt-0.5">All India • 3–7 Business Days</p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 text-center sm:text-left">
              <div className="flex flex-col items-center sm:items-start">
                <h4 className="font-serif text-xl font-medium text-white pb-2 mb-5 relative inline-block">
                  Quick Links & Policies
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 w-10 h-[2px] bg-[#B69A65]" />
                </h4>
                <ul className="space-y-2.5 text-sm text-[#D8D8D4] flex flex-col items-center sm:items-start">
                  {[
                    { label: 'Home', view: { name: 'home' } as const },
                    { label: 'Shop All Products', view: { name: 'shop' } as const },
                    { label: 'About Us', view: { name: 'about' } as const },
                    { label: 'Contact Us', view: { name: 'contact' } as const },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        onClick={() => navigate(item.view)}
                        className="inline-flex items-center gap-1.5 hover:text-[#D4BF92] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]" />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  ))}
                  {VRKSA_POLICIES.map((pol) => (
                    <li key={pol.id}>
                      <button
                        onClick={() => navigate({ name: 'policy', id: pol.id })}
                        className="inline-flex items-center gap-1.5 hover:text-[#D4BF92] transition-colors cursor-pointer text-xs text-[#A9B7A0]"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]" />
                        <span>{pol.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-center sm:items-start">
                <h4 className="font-serif text-xl font-medium text-white pb-2 mb-5 relative inline-block">
                  Our Formulations
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 w-10 h-[2px] bg-[#B69A65]" />
                </h4>
                <ul className="space-y-3 text-sm text-[#D8D8D4] flex flex-col items-center sm:items-start">
                  {PRODUCTS.map((p) => (
                    <li key={p.id}>
                      <button
                        onClick={() => navigate({ name: 'product', handle: p.handle })}
                        className="inline-flex items-center gap-1.5 text-center sm:text-left hover:text-[#D4BF92] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-[#B69A65] shrink-0" />
                        <span className="line-clamp-1">{p.shortTitle}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-center sm:items-start">
                <h4 className="font-serif text-xl font-medium text-white pb-2 mb-5 relative inline-block">
                  Recent Posts
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 w-10 h-[2px] bg-[#B69A65]" />
                </h4>
                <div className="space-y-4 w-full max-w-xs sm:max-w-none">
                  {JOURNAL_ARTICLES.slice(0, 2).map((art) => (
                    <button
                      key={art.slug}
                      onClick={() => navigate({ name: 'journal', slug: art.slug })}
                      className="flex items-start gap-3 text-left group cursor-pointer w-full"
                    >
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-16 h-16 rounded-md object-cover shrink-0 bg-[#343632]"
                      />
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#A9B7A0]">
                          <Calendar className="w-3 h-3" /> {art.date}
                        </span>
                        <p className="font-serif text-sm font-medium text-white group-hover:text-[#D4BF92] leading-snug mt-0.5 line-clamp-2">
                          {art.title}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Strip */}
      <div className="bg-[#2D2F2C] border-t border-white/10 py-5 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center text-center sm:text-left justify-between gap-3 text-xs text-[#D8D8D4]">
          <p>© {new Date().getFullYear()}, VRKSA — Confidence Meets Care. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            {['UPI', 'Razorpay', 'VISA', 'Mastercard', 'COD'].map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 rounded bg-white text-[#292B28] font-bold text-[10px] tracking-wider"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
