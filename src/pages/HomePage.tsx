import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  Calendar,
  Check,
  ChevronRight,
  Droplets,
  FlaskConical,
  Instagram,
  Quote,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import {
  BRAND,
  COMMUNITY_GALLERY,
  CONCERNS,
  JOURNAL_ARTICLES,
  PRODUCTS,
  REVIEWS,
} from '../data/vrksaData';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const HomePage: React.FC = () => {
  const { navigate, addToCart } = useStore();
  const [heroSlide, setHeroSlide] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<string>('all');

  const tanBundle = PRODUCTS.find((p) => p.handle === 'vrksa-tan-defence-system')!;
  const faceWash = PRODUCTS.find((p) => p.handle === 'vrksa-day-night-face-wash')!;
  const serum = PRODUCTS.find((p) => p.handle === 'hydraglow-face-serum')!;
  const spf = PRODUCTS.find((p) => p.handle === 'radiant-shield-spf-50-cream')!;
  const toothpaste = PRODUCTS.find((p) => p.handle === 'supermint-alum-fresh-toothpaste')!;

  const heroSlides = [
    {
      eyebrow: 'Look Gorgeous • Natural Glow',
      title: 'Your Journey To Perfect Skin',
      subtitle:
        'Infused with clean actives and earth-sourced ingredients, VRKSA is made to protect your glow and respect your skin’s nature — day in, night out.',
      bgImage: '/images/hero-home.jpg',
      ctaLabel: 'Shop Collection',
      secondaryLabel: 'Trial Kit • ₹299',
    },
    {
      eyebrow: 'Feel Pure. Look Radiant.',
      title: 'Glow Naturally Every Day',
      subtitle:
        'Vrksa skincare goes beyond cleansing — it restores, hydrates, and defends your skin with the power of nature and skin-safe clinical actives.',
      bgImage: '/images/hero-shop.jpg',
      ctaLabel: 'Shop SPF 50++++',
      secondaryLabel: 'Trial Kit • ₹299',
    },
    {
      eyebrow: 'Clean Organic & Natural Cosmetics',
      title: 'Even, Clear & Radiant Tone',
      subtitle:
        'Deal with hyperpigmentation—VRKSA formulations are crafted to even out skin tone, fade tan, and restore your skin’s natural clarity.',
      bgImage: '/images/hero-about.jpg',
      ctaLabel: 'Discover VRKSA Story',
      secondaryLabel: 'Trial Kit • ₹299',
    },
  ];

  // Auto-advance full-bleed background slides smoothly
  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  const currentHero = heroSlides[heroSlide];

  const ritualCards = [
    {
      step: '01 Cleanse',
      icon: Droplets,
      title: 'Day & Night Face Wash',
      desc: 'Gentle pH-balanced cleansing with Moringa, Avocado & mild Salicylic Acid for a fresh glow.',
      product: faceWash,
    },
    {
      step: '02 Repair',
      icon: Sparkles,
      title: 'HydraGlow Face Serum',
      desc: 'Featherlight Alpha-Arbutin, Niacinamide & Licorice elixir that fades dark spots and hydrates fast.',
      product: serum,
    },
    {
      step: '03 Protect',
      icon: Sun,
      title: 'Radiant Shield SPF 50++++',
      desc: 'Zero white cast moisturizer + sunscreen with Triple Ceramides & Tranexamic Acid.',
      product: spf,
    },
  ];

  const bestsellers = [faceWash, serum, spf, toothpaste];

  const visibleReviews =
    reviewFilter === 'all' ? REVIEWS.slice(0, 3) : REVIEWS.filter((r) => r.productHandle === reviewFilter);

  const marqueeWords = ['Gentle Care', 'Glow', 'Skincare', 'Botanical', 'Sun Shield', 'Hydration'];

  return (
    <div className="relative">
      {/* 1. FULL-BLEED ANIMATED BACKGROUND HERO SECTION (Mobile + Desktop) */}
      <section className="relative overflow-hidden min-h-[430px] sm:min-h-[560px] lg:min-h-[760px] flex items-end md:items-center bg-[#F7F4ED]">
        {/* Full-bleed auto-scrolling & panning animated background images on ALL screen sizes */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <AnimatePresence mode="sync">
            <motion.div
              key={heroSlide}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1.0 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.0, ease: 'easeInOut' },
                scale: { duration: 6.5, ease: 'linear' },
              }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={currentHero.bgImage}
                alt={currentHero.title}
                className="w-full h-full object-cover object-[80%_center] md:object-right"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Responsive Scrim: soft ivory wash on mobile top/left for crisp text, subtle directional gradient on desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F4ED]/95 via-[#F7F4ED]/80 to-[#F7F4ED]/35 md:bg-gradient-to-r md:from-[#F7F4ED]/95 md:via-[#F7F4ED]/68 md:to-transparent pointer-events-none" />

        {/* Full-Width Hero Foreground */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-20 pt-16 pb-10 sm:py-16">
          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Left Editorial Headline & CTAs */}
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-6">
              <motion.p
                key={`eyebrow-${heroSlide}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-script text-2xl sm:text-4xl text-[#244B3A]"
              >
                {currentHero.eyebrow}
              </motion.p>

              <motion.h1
                key={`title-${heroSlide}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="font-serif text-[38px] sm:text-6xl lg:text-[76px] font-medium text-[#292B28] leading-[1.06] max-w-2xl"
              >
                {currentHero.title}
              </motion.h1>

              <p className="text-xs sm:text-base lg:text-lg text-[#292B28]/85 max-w-xl leading-relaxed">
                {currentHero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-5 pt-1 sm:pt-2">
                <button
                  onClick={() => navigate({ name: 'shop' })}
                  className="inline-flex items-center gap-2.5 sm:gap-3 pl-5 sm:pl-7 pr-2 py-2 sm:py-2.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs sm:text-sm font-semibold hover:bg-[#193629] shadow-xl shadow-[#244B3A]/20 transition-all cursor-pointer"
                >
                  <span>{currentHero.ctaLabel}</span>
                  <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical GO BACK TOP Cue */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="hidden xl:flex flex-col items-center gap-2 fixed right-3 bottom-8 z-30 text-[10px] font-bold tracking-[0.22em] text-[#244B3A] hover:text-[#B69A65] cursor-pointer"
          style={{ writingMode: 'vertical-rl' }}
        >
          <span className="w-px h-5 bg-[#292B28]" />
          <span>GO BACK TOP</span>
          <ArrowUp className="w-3 h-3 rotate-90" />
        </button>
      </section>

      {/* 2. FEATURED SKINCARE / SHOP BY CONCERN */}
      <section className="bg-white pt-14 sm:pt-20 pb-12 sm:pb-14">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="text-center mb-8 sm:mb-12 space-y-1.5">
            <span className="eyebrow-script">Special Collections</span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-medium text-[#292B28]">
              Hydra Glow • Facewash • Radiant Shield
            </h2>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 sm:gap-6 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:gap-8">
            {CONCERNS.map((c) => (
              <button
                key={c.id}
                onClick={() => navigate({ name: 'shop', concern: c.id })}
                className="group text-left cursor-pointer w-[66vw] max-w-[255px] sm:w-[42%] sm:max-w-none lg:w-auto snap-start shrink-0"
              >
                <div className="aspect-[4/3.6] sm:aspect-[4/4.4] rounded-xl overflow-hidden bg-[#EFE9DC] shadow-sm w-full">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="pt-2.5 sm:pt-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg sm:text-2xl font-medium text-[#292B28] group-hover:text-[#244B3A] truncate">
                      {c.title}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-[#292B28]/60 mt-0.5 line-clamp-1">{c.subtitle}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#244B3A] shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT US / WHY VRKSA */}
      <section className="bg-white pb-14 sm:pb-20 pt-6 sm:pt-10 relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left Asymmetric Collage */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3.5 sm:gap-6 items-stretch sm:items-center">
              <div className="col-span-6">
                <div className="h-full min-h-[215px] max-h-[255px] sm:max-h-none sm:aspect-[3/4.6] rounded-xl overflow-hidden bg-[#EFE9DC] shadow-md">
                  <img
                    src={faceWash.images[1] ?? faceWash.images[0]}
                    alt="VRKSA Botanical Formulation"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="col-span-6 flex flex-col justify-between gap-3 sm:gap-6">
                <div className="bg-[#F7F4ED] sm:bg-transparent p-3 sm:p-0 sm:pl-1 rounded-xl border border-[#244B3A]/10 sm:border-0">
                  <p className="font-serif text-3xl sm:text-6xl lg:text-7xl font-bold text-[#292B28] leading-none">
                    100%
                  </p>
                  <p className="font-serif text-xs sm:text-xl lg:text-2xl font-semibold text-[#292B28] mt-0.5 sm:mt-1">
                    Clean Botanical Purity
                  </p>
                </div>

                <div className="aspect-[4/3.2] max-h-[175px] sm:max-h-none sm:aspect-[4/4.3] rounded-xl overflow-hidden bg-[#EFE9DC] shadow-md">
                  <img
                    src={serum.images[1] ?? serum.images[0]}
                    alt="VRKSA HydraGlow Serum"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right About Copy */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-7">
              <div>
                <span className="eyebrow-script">Welcome to VRKSA</span>
                <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-medium text-[#292B28] leading-tight mt-1.5 sm:mt-2">
                  Beauty, Wellness & Nature
                </h2>
              </div>

              <p className="text-[13px] sm:text-base lg:text-lg text-[#292B28]/75 leading-relaxed">
                {BRAND.sanskritMeaning}
              </p>

              <div className="grid grid-cols-2 gap-y-2.5 gap-x-3 sm:gap-y-4 sm:gap-x-8 pt-1">
                {[
                  'Anti-Oxidants Cosmetics',
                  'Elegance in Every Drop',
                  'Real People, Real Reviews',
                  '100% Satisfaction Guarantee',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 sm:gap-3 text-xs sm:text-base font-serif font-medium text-[#292B28]">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
                <button
                  onClick={() => navigate({ name: 'about' })}
                  className="inline-flex items-center gap-2.5 sm:gap-3 pl-5 sm:pl-7 pr-2 py-2 sm:py-2.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs sm:text-sm font-semibold hover:bg-[#193629] transition-all cursor-pointer"
                >
                  <span>Explore Now</span>
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </button>

                <button
                  onClick={() => navigate({ name: 'shop' })}
                  className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
                >
                  <span className="w-10 h-10 sm:w-13 sm:h-13 rounded-full bg-[#EFE9DC] border border-[#244B3A]/20 flex items-center justify-center text-[#244B3A]">
                    <Sparkles className="w-4 h-4 sm:w-6 sm:h-6" />
                  </span>
                  <div className="text-left">
                    <p className="font-serif text-sm sm:text-lg font-semibold text-[#292B28] group-hover:text-[#244B3A]">
                      VRKSA Ritual
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#292B28]/60">Confidence Meets Care</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE VRKSA RITUAL — Overlapping Photo + White Card + Floating Icon Box */}
      <section className="bg-[#F7F4ED] py-14 sm:py-20 border-y border-[#244B3A]/8">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-end mb-7 sm:mb-11">
            <div className="lg:col-span-6">
              <span className="eyebrow-script">We Offer</span>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-medium text-[#292B28] leading-tight mt-1.5 sm:mt-2">
                The 3-Step VRKSA Skincare Ritual
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pl-10 space-y-3 sm:space-y-4">
              <p className="text-xs sm:text-base text-[#292B28]/75 leading-relaxed">
                Cleanse • Repair • Protect. Our daily formulations nourish, brighten, and defend your skin without
                heaviness or white cast.
              </p>
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                <button
                  onClick={() => addToCart(tanBundle, 1, true)}
                  className="inline-flex items-center gap-2.5 pl-4 sm:pl-6 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs sm:text-sm font-semibold hover:bg-[#193629] transition-all cursor-pointer"
                >
                  <span>Full Ritual • ₹2,999</span>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 md:grid md:grid-cols-3 md:gap-8">
            {ritualCards.map(({ step, icon: Icon, title, desc, product }) => (
              <div key={step} className="group w-[76vw] max-w-[300px] sm:w-[55%] sm:max-w-none md:w-auto snap-start shrink-0">
                <button
                  onClick={() => navigate({ name: 'product', handle: product.handle })}
                  className="block w-full aspect-[4/3] sm:aspect-[4/3.5] rounded-t-2xl overflow-hidden bg-[#EFE9DC] cursor-pointer"
                >
                  <img
                    src={product.images[0]}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>

                <div className="relative bg-white rounded-b-2xl rounded-tl-2xl -mt-5 sm:-mt-8 p-4 pt-6 sm:p-7 sm:pt-8 shadow-sm border border-[#244B3A]/8">
                  <span className="absolute -top-5 right-4 sm:-top-7 sm:right-6 w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-white shadow-md border border-[#244B3A]/10 flex items-center justify-center text-[#244B3A]">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </span>

                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#B69A65]">{step}</span>
                  <button
                    onClick={() => navigate({ name: 'product', handle: product.handle })}
                    className="block text-left cursor-pointer w-full"
                  >
                    <h3 className="font-serif text-xl sm:text-[26px] font-medium text-[#292B28] mt-0.5 sm:mt-1 group-hover:text-[#244B3A] truncate">
                      {title}
                    </h3>
                  </button>
                  <p className="text-xs sm:text-sm text-[#292B28]/70 mt-1.5 leading-relaxed line-clamp-2">{desc}</p>

                  <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-[#244B3A]/10 flex items-center justify-between">
                    <button
                      onClick={() => navigate({ name: 'product', handle: product.handle })}
                      className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#292B28] hover:text-[#244B3A] cursor-pointer"
                    >
                      Read More <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-2">
                      <span className="text-sm sm:text-base font-bold text-[#244B3A]">₹{product.price}</span>
                      <button
                        onClick={() => addToCart(product, 1, true)}
                        className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#244B3A] text-[#F7F4ED] text-[11px] sm:text-xs font-semibold hover:bg-[#193629] cursor-pointer"
                      >
                        + Bag
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BESTSELLERS E-COMMERCE GRID */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-11">
            <div>
              <span className="eyebrow-script">Shop Favorites</span>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-medium text-[#292B28] mt-1.5 sm:mt-2">
                VRKSA Bestselling Essentials
              </h2>
            </div>
            <button
              onClick={() => navigate({ name: 'shop' })}
              className="inline-flex items-center gap-2.5 sm:gap-3 pl-5 sm:pl-6 pr-2 py-1.5 sm:py-2 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs sm:text-sm font-semibold hover:bg-[#193629] self-start md:self-auto cursor-pointer"
            >
              <span>View All 6 Products</span>
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
            </button>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 sm:gap-6 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:gap-8">
            {bestsellers.map((product) => (
              <div key={product.id} className="w-[64vw] max-w-[245px] sm:w-[44%] sm:max-w-none lg:w-auto snap-start shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US + FULL-WIDTH BOLD MARQUEE */}
      <section className="bg-[#F7F4ED] pt-16 sm:pt-20 overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 pb-16">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-7">
              <div>
                <span className="eyebrow-script">Why VRKSA</span>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#292B28] mt-2">
                  Elegance in Every Drop
                </h2>
                <p className="text-sm sm:text-base lg:text-lg text-[#292B28]/75 mt-3 max-w-xl leading-relaxed">
                  Clean organic and natural cosmetic formulations—deal with hyperpigmentation, even out skin tone, and
                  restore your skin’s natural clarity.
                </p>
              </div>

              <div className="space-y-7 pt-2">
                {[
                  {
                    icon: FlaskConical,
                    title: 'Botanicals + Gentle Molecules',
                    desc: 'Niacinamide, Ceramides, Alpha-Arbutin & Tranexamic Acid blended with Moringa, Licorice, and Mulberry.',
                  },
                  {
                    icon: Sparkles,
                    title: 'Real People, Real Reviews, Real Results',
                    desc: 'We listen closely to our customers—crafting pH-balanced, zero white cast, fast-absorbing daily formulas.',
                  },
                  {
                    icon: ShoppingBag,
                    title: 'Free Shipping Across India',
                    desc: 'Free shipping on all orders (3–7 business days), COD available, and easy 3-day returns via care@vrksa.in.',
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-5">
                    <span className="w-18 h-18 rounded-full border border-[#244B3A]/20 bg-white flex items-center justify-center text-[#244B3A] shrink-0 shadow-2xs">
                      <Icon className="w-7 h-7 stroke-[1.5]" />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-medium text-[#292B28]">{title}</h3>
                      <p className="text-sm text-[#292B28]/70 mt-1 max-w-md leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-xl bg-[#EFE9DC] border border-[#244B3A]/10">
                <img
                  src={BRAND.tanBannerUrl}
                  alt="Why Trust VRKSA Skincare"
                  loading="lazy"
                  className="w-full h-auto max-h-[225px] sm:max-h-none object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Bold Forest Green Marquee Strip */}
        <div className="bg-[#244B3A] text-[#F7F4ED] py-6 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((word, idx) => (
              <div key={idx} className="flex items-center gap-10 shrink-0">
                <span className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                  {word}
                </span>
                <span className="w-16 h-8 rounded-full border border-white/60 inline-block" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. COMPACT REAL SKIN, REAL STORIES (TESTIMONIALS) */}
      <section className="bg-[#F7F4ED] py-14 sm:py-18 border-t border-[#244B3A]/10">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-9">
            <div>
              <span className="eyebrow-script">Testimonials</span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#292B28] mt-1.5">
                Real Skin, Real Stories
              </h2>
            </div>
            <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 -mx-5 px-5 sm:mx-0 sm:px-0">
              {[
                { id: 'all', label: 'Featured' },
                { id: 'hydraglow-face-serum', label: 'HydraGlow' },
                { id: 'radiant-shield-spf-50-cream', label: 'SPF 50++++' },
                { id: 'vrksa-day-night-face-wash', label: 'Face Wash' },
                { id: 'supermint-alum-fresh-toothpaste', label: 'Oral Care' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setReviewFilter(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer shrink-0 transition-colors ${
                    reviewFilter === tab.id
                      ? 'bg-[#244B3A] text-[#F7F4ED] shadow-xs'
                      : 'bg-white border border-[#244B3A]/15 text-[#292B28] hover:bg-[#EFE9DC]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 md:grid md:grid-cols-3 md:gap-6">
            {visibleReviews.map((rev) => (
              <div
                key={rev.id}
                className="w-[78vw] max-w-[315px] sm:w-[56%] sm:max-w-none md:w-auto snap-start shrink-0 bg-white rounded-2xl p-5 sm:p-6 border border-[#244B3A]/10 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[#B69A65] text-[#B69A65]" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-[#B69A65]/45" />
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#292B28] leading-snug line-clamp-1">
                    {rev.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#292B28]/75 mt-1.5 line-clamp-3 leading-relaxed">
                    “{rev.body}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[#244B3A]/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-bold flex items-center justify-center shrink-0">
                      {rev.author.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#292B28] truncate">{rev.author}</p>
                      <p className="text-[10px] font-medium text-[#244B3A]/75">Verified Buyer</p>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate({ name: 'product', handle: rev.productHandle })}
                    className="px-2.5 py-1 rounded-full bg-[#F7F4ED] text-[#244B3A] text-[11px] font-semibold hover:bg-[#DCE3D6] transition-colors shrink-0 cursor-pointer"
                  >
                    {rev.productTitle.replace('VRKSA ', '').replace(' Cream', '').replace(' Face Serum', '')} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. COMMUNITY + 10. LATEST JOURNAL */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
          {/* Community */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="eyebrow-script">Community</span>
                <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#292B28] mt-2">
                  Be-You by VRKSA
                </h2>
              </div>
              <a
                href={BRAND.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-semibold hover:bg-[#193629] self-start sm:self-auto"
              >
                <Instagram className="w-4 h-4" /> Follow @vrksa.in
              </a>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5 lg:gap-5">
              {COMMUNITY_GALLERY.map((item, idx) => (
                <a
                  key={idx}
                  href={BRAND.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative rounded-xl overflow-hidden aspect-[4/4.2] max-h-[225px] sm:max-h-none sm:aspect-[3/4] bg-[#EFE9DC] min-w-[54%] sm:min-w-[36%] lg:min-w-0 snap-start shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold text-[#D4BF92]">{item.tag}</span>
                    <p className="text-xs leading-snug mt-0.5 line-clamp-2">{item.caption}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Journal */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-10">
              <div>
                <span className="eyebrow-script">Latest Blog</span>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#292B28] mt-1.5 sm:mt-2">
                  Skincare Tips & Routines
                </h2>
              </div>
              <button
                onClick={() => navigate({ name: 'journal' })}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#244B3A] hover:underline cursor-pointer self-start sm:self-auto"
              >
                View All Articles <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:gap-7">
              {JOURNAL_ARTICLES.slice(0, 4).map((art) => (
                <button
                  key={art.slug}
                  onClick={() => navigate({ name: 'journal', slug: art.slug })}
                  className="group text-left bg-[#F7F4ED] rounded-xl overflow-hidden border border-[#244B3A]/10 hover:shadow-lg transition-all flex flex-col cursor-pointer w-[76vw] max-w-[285px] sm:w-[46%] sm:max-w-none lg:w-auto snap-start shrink-0"
                >
                  <div className="w-full aspect-[4/2.6] sm:aspect-[16/11] overflow-hidden bg-[#EFE9DC] shrink-0">
                    <img
                      src={art.image}
                      alt={art.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#244B3A]">
                        <Calendar className="w-3 h-3 text-[#B69A65]" /> {art.date}
                      </span>
                      <h3 className="font-serif text-lg sm:text-2xl font-medium text-[#292B28] leading-snug mt-1.5 group-hover:text-[#244B3A] line-clamp-2">
                        {art.title}
                      </h3>
                    </div>
                    <span className="mt-3 sm:mt-5 text-xs font-bold text-[#244B3A] inline-flex items-center gap-1">
                      Read More <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
