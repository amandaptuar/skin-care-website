import React from 'react';
import { Heart, ShoppingBag, Star, Zap } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, compact = false }) => {
  const { navigate, addToCart, openCheckout, wishlist, toggleWishlist } = useStore();
  const isSaved = wishlist.includes(product.id);

  const discountPct = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const formatPrice = (val: number) =>
    Number.isInteger(val) ? val.toLocaleString('en-IN') : val.toFixed(2);

  return (
    <article className="group flex flex-col h-full bg-white rounded-2xl border border-[#244B3A]/10 lg:border-transparent p-2.5 sm:p-3 lg:p-0 shadow-2xs lg:shadow-none">
      {/* Studio Image Container */}
      <div className="relative aspect-[4/3.8] max-h-[245px] sm:max-h-none sm:aspect-[3/3.6] rounded-xl sm:rounded-2xl bg-[#EFE9DC] overflow-hidden shrink-0">
        <button
          onClick={() => navigate({ name: 'product', handle: product.handle })}
          className="block w-full h-full cursor-pointer"
          aria-label={`View ${product.title}`}
        >
          <img
            src={product.images[0]}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={product.title}
              loading="lazy"
              className="hidden lg:block absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}
        </button>

        {/* Minimal Top Badges */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-wrap gap-1 pointer-events-none">
          {product.badge && (
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] uppercase tracking-wider font-bold bg-[#244B3A] text-[#F7F4ED]">
              {product.badge}
            </span>
          )}
          {discountPct > 0 && (
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] uppercase tracking-wider font-bold bg-[#B69A65] text-[#292B28]">
              -{discountPct}%
            </span>
          )}
        </div>

        {/* Wishlist Icon */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer ${
            isSaved
              ? 'bg-[#244B3A] text-[#F7F4ED]'
              : 'bg-[#F7F4ED]/85 text-[#292B28] hover:bg-white'
          }`}
          aria-label="Save to wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        {/* Desktop-Only Hover Action Bar (Leaves mobile photo completely unobstructed!) */}
        <div className="hidden lg:flex absolute inset-x-3 bottom-3 gap-1.5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={() => addToCart(product, 1, true)}
            className="flex-1 py-2.5 px-3 rounded-full bg-[#244B3A]/95 backdrop-blur-md text-[#F7F4ED] text-[11px] font-semibold uppercase tracking-wider hover:bg-[#193629] inline-flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Bag
          </button>
          <button
            onClick={() => openCheckout(product, 1)}
            className="py-2.5 px-3.5 rounded-full bg-[#F7F4ED]/95 backdrop-blur-md text-[#244B3A] text-[11px] font-bold uppercase tracking-wider hover:bg-[#B69A65] hover:text-[#292B28] inline-flex items-center justify-center gap-1 shadow-lg cursor-pointer"
            title="Instant 2-Step Buy"
          >
            <Zap className="w-3.5 h-3.5" />
            Buy
          </button>
        </div>
      </div>

      {/* Product Info + Clean Mobile Actions Below */}
      <div className="pt-2.5 sm:pt-3.5 px-0.5 flex-1 flex flex-col justify-between gap-2">
        <div>
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-[#292B28]/60">
            <span className="uppercase tracking-[0.1em] font-semibold text-[#244B3A]/80 truncate">
              {product.size}
            </span>
            <span className="inline-flex items-center gap-0.5 font-semibold text-[#292B28] shrink-0">
              <Star className="w-3 h-3 fill-[#B69A65] text-[#B69A65]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <button
            onClick={() => navigate({ name: 'product', handle: product.handle })}
            className="text-left block w-full mt-1 cursor-pointer"
          >
            <h3 className="font-serif text-[17px] sm:text-[22px] font-semibold text-[#292B28] leading-snug line-clamp-2 group-hover:text-[#244B3A] transition-colors">
              {product.shortTitle}
            </h3>
          </button>

          {!compact && (
            <p className="hidden sm:block text-xs text-[#292B28]/65 line-clamp-1 mt-0.5">{product.subtitle}</p>
          )}
        </div>

        <div className="space-y-2 pt-0.5">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-bold text-[#244B3A]">
                ₹{formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-[11px] sm:text-xs text-[#292B28]/45 line-through">
                  ₹{formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <button
              onClick={() => openCheckout(product, 1)}
              className="hidden lg:inline-block text-[11px] font-bold uppercase tracking-wider text-[#244B3A] hover:text-[#B69A65] underline underline-offset-4 cursor-pointer"
            >
              Quick Buy →
            </button>
          </div>

          {/* Mobile / Tablet Clean Bottom Action Buttons */}
          <div className="grid grid-cols-2 gap-1.5 lg:hidden">
            <button
              onClick={() => addToCart(product, 1, true)}
              className="py-2 px-2 rounded-full bg-[#244B3A] text-[#F7F4ED] text-[11px] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <ShoppingBag className="w-3 h-3" />
              Add
            </button>
            <button
              onClick={() => openCheckout(product, 1)}
              className="py-2 px-2 rounded-full bg-[#EFE9DC] text-[#244B3A] text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Zap className="w-3 h-3" />
              Buy
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
