import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  FlaskConical,
  Heart,
  Leaf,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Wallet,
  Zap,
  ZoomIn,
} from 'lucide-react';
import { INGREDIENTS, PRODUCTS, REVIEWS } from '../data/vrksaData';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  handle: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ handle }) => {
  const { navigate, addToCart, openCheckout, wishlist, toggleWishlist, showToast } = useStore();

  const product = PRODUCTS.find((p) => p.handle === handle) ?? PRODUCTS[0];
  const [selectedImg, setSelectedImg] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [qty, setQty] = useState(1);

  // PIN delivery checker
  const [pin, setPin] = useState('');
  const [pinResult, setPinResult] = useState<string | null>(null);

  // Clickable ingredient glossary (default first active open on desktop for richer visual state)
  const [selectedIngredientName, setSelectedIngredientName] = useState<string | null>(
    product.keyActives[0] ?? null
  );

  // Local reviews state (pre-seeded with authentic vrksa.in reviews + ability to submit)
  const [extraReviews, setExtraReviews] = useState<typeof REVIEWS>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revName, setRevName] = useState('');
  const [revTitle, setRevTitle] = useState('');
  const [revBody, setRevBody] = useState('');

  const productReviews = useMemo(
    () => [
      ...extraReviews.filter((r) => r.productHandle === product.handle),
      ...REVIEWS.filter((r) => r.productHandle === product.handle),
    ],
    [extraReviews, product.handle]
  );

  const relatedProducts = useMemo(
    () =>
      product.relatedHandles
        .map((h) => PRODUCTS.find((p) => p.handle === h))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [product.relatedHandles]
  );

  const isSaved = wishlist.includes(product.id);
  const discountPct = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const matchedGlossary = useMemo(() => {
    if (!selectedIngredientName) return null;
    const low = selectedIngredientName.toLowerCase();
    return (
      INGREDIENTS.find(
        (i) =>
          low.includes(i.id) ||
          i.name.toLowerCase().includes(low) ||
          low.includes(i.name.split(' ')[0].toLowerCase())
      ) ?? {
        id: low,
        name: selectedIngredientName,
        botanicalOrScientific: 'Skin-Safe Botanical / Clinical Component',
        origin: 'Clinical Active' as const,
        tagline: 'Selected for purity, stability, and gentle daily skin compatibility',
        description: `${selectedIngredientName} works inside ${product.shortTitle} to support barrier comfort, absorption, and consistent botanical performance without harsh irritation.`,
        benefits: ['Dermatologically balanced concentration', 'Supports daily ritual efficacy', 'Works cleanly across Indian skin types'],
        foundInHandles: [product.handle],
      }
    );
  }, [selectedIngredientName, product.handle, product.shortTitle]);

  const handlePinCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pin)) {
      setPinResult('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    const metro = /^[1456]/.test(pin);
    const eta = metro ? '2–3 business days' : '3–5 business days';
    setPinResult(`Express Delivery in ${eta} to ${pin} • Cash on Delivery (COD) Available ✓`);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revBody.trim()) return;
    setExtraReviews((prev) => [
      {
        id: `custom-${Date.now()}`,
        author: revName.trim(),
        rating: 5,
        title: revTitle.trim() || 'Loved this VRKSA product!',
        body: revBody.trim(),
        verified: true,
        date: 'Just now',
        productHandle: product.handle,
        productTitle: product.title,
      },
      ...prev,
    ]);
    setRevName('');
    setRevTitle('');
    setRevBody('');
    setShowReviewForm(false);
    showToast('Thank you! Your review has been added.');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-28 sm:pb-16">
      {/* Clean Breadcrumb Bar */}
      <div className="bg-[#F7F4ED] border-b border-[#244B3A]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <nav className="flex flex-wrap items-center gap-1.5 text-[#292B28]/70">
            <button onClick={() => navigate({ name: 'home' })} className="hover:text-[#244B3A] cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]" />
            <button onClick={() => navigate({ name: 'shop' })} className="hover:text-[#244B3A] cursor-pointer">
              Shop
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]" />
            <span className="text-[#244B3A] font-semibold truncate max-w-[220px] sm:max-w-none">
              {product.shortTitle}
            </span>
          </nav>

          <div className="hidden md:flex items-center gap-5 text-[11px] font-semibold uppercase tracking-wider text-[#244B3A]/80">
            <button onClick={() => scrollToSection('pdp-ritual')} className="hover:text-[#244B3A] cursor-pointer">
              How to Use &amp; Actives
            </button>
            <button onClick={() => scrollToSection('pdp-reviews')} className="hover:text-[#244B3A] cursor-pointer">
              Reviews ({productReviews.length})
            </button>
          </div>
        </div>
      </div>

      {/* Above-The-Fold Desktop Split: Balanced Gallery Left + Focused Buy Box Right */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 sm:pt-8 lg:pt-10 overflow-x-clip">
        <div className="grid lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          {/* LEFT: Gallery Column (Vertical Thumbnails on Desktop + Main Framed Image) */}
          <div className="lg:col-span-6 min-w-0 lg:sticky lg:top-24 space-y-4">
            <div className="flex flex-col-reverse xl:flex-row gap-3.5 items-stretch">
              {/* Thumbnails: Horizontal row below on mobile/tablet, crisp vertical strip on xl desktop */}
              <div className="flex xl:flex-col gap-2.5 overflow-x-auto xl:overflow-y-auto xl:max-h-[540px] no-scrollbar pb-1 xl:pb-0 shrink-0">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    onClick={() => {
                      setSelectedImg(idx);
                      setZoomed(false);
                    }}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer bg-[#EFE9DC] ${
                      selectedImg === idx
                        ? 'border-[#244B3A] ring-2 ring-[#244B3A]/20'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.title} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Main Product Stage — Proportioned cleanly for Desktop Viewports */}
              <div
                onClick={() => setZoomed((z) => !z)}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setZoomed(false)}
                className="relative flex-1 aspect-[4/3.2] max-h-[270px] sm:max-h-[460px] lg:aspect-square lg:max-h-[540px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#EFE9DC] border border-[#244B3A]/12 shadow-sm cursor-zoom-in group"
              >
                <img
                  src={product.images[selectedImg] ?? product.images[0]}
                  alt={product.title}
                  style={
                    zoomed
                      ? {
                          transform: 'scale(1.85)',
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        }
                      : undefined
                  }
                  className="w-full h-full object-cover transition-transform duration-200"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {product.badge && (
                    <span className="px-3 py-1 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-semibold shadow-xs">
                      {product.badge}
                    </span>
                  )}
                  {discountPct > 0 && (
                    <span className="px-3 py-1 rounded-full bg-[#B69A65] text-[#292B28] text-xs font-bold shadow-xs">
                      Save {discountPct}%
                    </span>
                  )}
                </div>
                <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-semibold text-[#292B28] inline-flex items-center gap-1.5 shadow-sm">
                  <ZoomIn className="w-3.5 h-3.5 text-[#244B3A]" />
                  {zoomed ? 'Click to Reset' : 'Hover or Click to Zoom'}
                </span>
              </div>
            </div>

            {/* Subtle Desktop Formulation Pillars Below Gallery */}
            <div className="hidden lg:grid grid-cols-3 gap-3 pt-1">
              {[
                { icon: <Leaf className="w-4 h-4 text-[#244B3A]" />, label: '100% Clean Botanicals' },
                { icon: <Sparkles className="w-4 h-4 text-[#244B3A]" />, label: 'Dermatologist Safe' },
                { icon: <ShieldCheck className="w-4 h-4 text-[#244B3A]" />, label: 'Paraben & Sulfate Free' },
              ].map((pillar) => (
                <div
                  key={pillar.label}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F7F4ED] border border-[#244B3A]/10 text-xs font-semibold text-[#292B28]"
                >
                  {pillar.icon}
                  <span>{pillar.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Clean Focused Buy Box */}
          <div className="lg:col-span-6 min-w-0 space-y-5">
            {/* Meta + Title + Rating */}
            <div className="space-y-2 pb-4 border-b border-[#244B3A]/10">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#244B3A]">
                <span className="uppercase tracking-[0.14em] bg-[#EFE9DC] px-3 py-1 rounded-full">
                  {product.category} • {product.size}
                </span>
                <button
                  onClick={() => scrollToSection('pdp-reviews')}
                  className="inline-flex items-center gap-1.5 text-[#292B28] hover:text-[#244B3A] cursor-pointer"
                >
                  <Star className="w-4 h-4 fill-[#B69A65] text-[#B69A65]" />
                  <strong>{product.rating.toFixed(1)}</strong>
                  <span className="text-[#292B28]/65 underline decoration-[#B69A65]">
                    ({productReviews.length} Verified Reviews)
                  </span>
                </button>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#292B28] leading-[1.12] pt-1">
                {product.title}
              </h1>
              <p className="text-sm sm:text-base text-[#244B3A] font-medium">{product.subtitle}</p>
            </div>

            {/* Price Strip */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#244B3A]/12 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl sm:text-[34px] font-bold text-[#244B3A]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.compareAtPrice && (
                  <span className="text-base text-[#292B28]/45 line-through">
                    ₹{product.compareAtPrice.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-xs text-[#292B28]/60">Inclusive of all taxes</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DCE3D6] text-[#244B3A] text-xs font-bold">
                <Truck className="w-3.5 h-3.5" /> In Stock • Free Pan-India Shipping
              </span>
            </div>

            {/* Short Description */}
            <p className="text-sm sm:text-[15px] text-[#292B28]/82 leading-relaxed">{product.description}</p>

            {/* Key Benefits — Compact 2-Col Grid on Desktop */}
            <div className="grid sm:grid-cols-2 gap-2.5 bg-[#F7F4ED] p-4 rounded-2xl border border-[#244B3A]/10">
              {product.benefits.slice(0, 4).map((b) => (
                <div key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#292B28]">
                  <span className="w-5 h-5 rounded-full bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="leading-snug">{b}</span>
                </div>
              ))}
            </div>

            {/* Purchase Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="inline-flex items-center rounded-full border border-[#244B3A]/25 bg-white h-12 px-1 shrink-0">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-[#244B3A] hover:bg-[#EFE9DC] rounded-full cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 sm:w-10 text-center font-bold text-sm">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="p-2.5 text-[#244B3A] hover:bg-[#EFE9DC] rounded-full cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => addToCart(product, qty, true)}
                  className="flex-1 min-w-0 h-12 px-5 sm:px-6 rounded-full bg-[#244B3A] text-[#F7F4ED] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:bg-[#193629] shadow-lg shadow-[#244B3A]/15 transition-all cursor-pointer truncate"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span className="truncate">Add to Bag • ₹{(product.price * qty).toLocaleString('en-IN')}</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`h-12 w-12 rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    isSaved
                      ? 'bg-[#244B3A] text-[#F7F4ED] border-[#244B3A]'
                      : 'bg-white border-[#244B3A]/20 text-[#292B28] hover:border-[#244B3A]'
                  }`}
                  aria-label="Save to wishlist"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => openCheckout(product, qty)}
                className="w-full h-12 rounded-full bg-[#B69A65] text-[#292B28] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:bg-[#D4BF92] transition-all cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                Buy It Now (UPI / Card / NetBanking / COD)
              </button>
            </div>

            {/* Delivery Estimator & Trust Row */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#EFE9DC]/75 border border-[#244B3A]/12 space-y-3.5">
              <form onSubmit={handlePinCheck} className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#244B3A] flex items-center gap-1.5 shrink-0">
                  <MapPin className="w-3.5 h-3.5" /> Check Delivery
                </label>
                <div className="flex flex-1 gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 6-digit PIN"
                    className="flex-1 min-w-0 px-4 py-2 rounded-full bg-white border border-[#244B3A]/15 text-xs sm:text-sm outline-none focus:border-[#244B3A]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-semibold hover:bg-[#193629] cursor-pointer shrink-0"
                  >
                    Check
                  </button>
                </div>
              </form>
              {pinResult && <p className="text-xs font-semibold text-[#244B3A]">{pinResult}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2.5 border-t border-[#244B3A]/10 text-xs font-medium text-[#292B28]">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#244B3A] shrink-0" />
                  <span>Free Shipping India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-[#244B3A] shrink-0" />
                  <span>COD Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-[#244B3A] shrink-0" />
                  <span>3-Day Easy Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Band 1: How to Use Ritual + Clickable Ingredient Intelligence */}
      <section id="pdp-ritual" className="bg-[#EFE9DC]/45 border-y border-[#244B3A]/10 mt-12 sm:mt-14 py-10 sm:py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left 5 Cols: How To Use + Shipping Promise */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-[#244B3A]/10 shadow-2xs space-y-4">
              <div>
                <span className="eyebrow-script">Daily Application</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292B28] mt-0.5">How to Use</h2>
              </div>
              <ol className="space-y-3.5">
                {product.howToUse.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#292B28]/82 leading-relaxed">
                    <span className="w-6 h-6 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-6 rounded-2xl sm:rounded-3xl bg-[#244B3A] text-[#F7F4ED] flex items-start gap-3.5">
              <ShieldCheck className="w-6 h-6 text-[#B69A65] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-[#DCE3D6] space-y-1.5">
                <p className="font-serif font-semibold text-base text-white">VRKSA Shipping &amp; Refund Promise</p>
                <p>
                  Free shipping across India (dispatched within 2 business days, delivered in 3–7 business days).
                  Unused items in original packaging can be returned within 3 days via care@vrksa.in.
                </p>
                <button
                  onClick={() => navigate({ name: 'policy', id: 'shipping' })}
                  className="text-[#D4BF92] font-semibold underline cursor-pointer pt-0.5"
                >
                  Read Full Shipping &amp; Return Policy →
                </button>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Clickable Ingredient Glossary + Full INCI */}
          <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#244B3A]/10 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="eyebrow-script">Active Botanicals</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292B28] mt-0.5">
                  Ingredient Intelligence
                </h2>
              </div>
              <span className="text-[11px] font-semibold text-[#244B3A] bg-[#DCE3D6] px-3 py-1 rounded-full shrink-0">
                Select any active
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.keyActives.map((act) => {
                const isOpen = selectedIngredientName === act;
                return (
                  <button
                    key={act}
                    onClick={() => setSelectedIngredientName(isOpen ? null : act)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                      isOpen
                        ? 'bg-[#244B3A] text-[#F7F4ED] shadow-xs'
                        : 'bg-[#EFE9DC] text-[#244B3A] hover:bg-[#DCE3D6]'
                    }`}
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    {act}
                  </button>
                );
              })}
            </div>

            {matchedGlossary && (
              <div className="p-5 rounded-2xl bg-[#F7F4ED] border border-[#244B3A]/15 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-[#244B3A]">{matchedGlossary.name}</p>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B69A65] bg-white px-2.5 py-1 rounded-full border border-[#B69A65]/25">
                    {matchedGlossary.origin}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#292B28]">{matchedGlossary.tagline}</p>
                <p className="text-xs sm:text-sm text-[#292B28]/78 leading-relaxed">{matchedGlossary.description}</p>
              </div>
            )}

            <details className="text-xs sm:text-sm text-[#292B28]/75 pt-3 border-t border-[#244B3A]/10">
              <summary className="font-semibold text-[#244B3A] cursor-pointer">
                View Complete INCI Ingredient List ({product.fullIngredients.length} ingredients)
              </summary>
              <p className="mt-2.5 text-xs leading-relaxed text-[#292B28]/75">
                {product.fullIngredients.join(', ')}.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Verified Purchase Reviews */}
      <section
        id="pdp-reviews"
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-10 sm:mt-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B69A65]">Customer Proof</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292B28] mt-1">
              Verified Reviews ({productReviews.length})
            </h2>
          </div>
          <button
            onClick={() => setShowReviewForm((s) => !s)}
            className="px-5 py-2.5 rounded-full border border-[#244B3A]/25 text-xs font-bold text-[#244B3A] hover:bg-[#244B3A] hover:text-[#F7F4ED] transition-colors cursor-pointer self-start sm:self-auto"
          >
            {showReviewForm ? 'Cancel' : 'Write a Review'}
          </button>
        </div>

        {showReviewForm && (
          <form
            onSubmit={handleSubmitReview}
            className="mb-8 p-6 rounded-3xl bg-white border border-[#244B3A]/15 space-y-3 max-w-2xl"
          >
            <h4 className="font-serif text-2xl font-semibold">Share Your Experience</h4>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                placeholder="Your Name"
                className="px-4 py-2.5 rounded-xl bg-[#F7F4ED] border border-[#244B3A]/15 text-sm outline-none"
              />
              <input
                type="text"
                value={revTitle}
                onChange={(e) => setRevTitle(e.target.value)}
                placeholder="Review Headline"
                className="px-4 py-2.5 rounded-xl bg-[#F7F4ED] border border-[#244B3A]/15 text-sm outline-none"
              />
            </div>
            <textarea
              required
              rows={3}
              value={revBody}
              onChange={(e) => setRevBody(e.target.value)}
              placeholder="How did this formula feel on your skin?"
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F4ED] border border-[#244B3A]/15 text-sm outline-none"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-bold cursor-pointer"
            >
              Submit Review
            </button>
          </form>
        )}

        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {(productReviews.length > 0 ? productReviews : REVIEWS.slice(0, 3)).map((r) => (
            <div
              key={r.id}
              className="w-[78vw] max-w-[310px] sm:w-auto sm:max-w-none snap-start shrink-0 bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#244B3A]/10 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#B69A65] text-[#B69A65]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#DCE3D6] text-[#244B3A]">
                    Verified Purchase
                  </span>
                </div>
                <h4 className="font-serif text-xl font-semibold text-[#292B28]">{r.title}</h4>
                <p className="text-xs sm:text-sm text-[#292B28]/75 leading-relaxed">“{r.body}”</p>
              </div>
              <p className="text-xs font-bold text-[#244B3A] pt-3 border-t border-[#244B3A]/10">
                {r.author} {r.skinType ? `• ${r.skinType}` : ''}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products & Routine Bundles */}
      {relatedProducts.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-12 sm:mt-14 pt-10 sm:pt-12 border-t border-[#244B3A]/10">
          <div className="mb-6 sm:mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B69A65]">Pair It With</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292B28] mt-1">
              Related Rituals &amp; Bundles
            </h2>
          </div>
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {relatedProducts.map((rp) => (
              <div key={rp.id} className="w-[66vw] max-w-[250px] sm:w-auto sm:max-w-none snap-start shrink-0">
                <ProductCard product={rp} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sticky Add to Bag Bar on Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[#F7F4ED]/95 backdrop-blur-md border-t border-[#244B3A]/15 px-4 py-3 shadow-2xl">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#292B28] truncate">{product.shortTitle}</p>
            <p className="text-sm font-bold text-[#244B3A]">₹{(product.price * qty).toLocaleString('en-IN')}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => addToCart(product, qty, true)}
              className="px-4 py-2.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-bold cursor-pointer"
            >
              Add to Bag
            </button>
            <button
              onClick={() => openCheckout(product, qty)}
              className="px-4 py-2.5 rounded-full bg-[#B69A65] text-[#292B28] text-xs font-bold cursor-pointer"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
