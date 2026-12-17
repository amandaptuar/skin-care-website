import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplets,
  FlaskConical,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
  Sun,
} from 'lucide-react';
import { BRAND, JOURNAL_ARTICLES, PRODUCTS } from '../data/vrksaData';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();
  const faceWash = PRODUCTS.find((p) => p.handle === 'vrksa-day-night-face-wash')!;
  const serum = PRODUCTS.find((p) => p.handle === 'hydraglow-face-serum')!;

  return (
    <div>
      {/* About Hero Banner with Full-Bleed Responsive Background Image (Mobile + Desktop) */}
      <section className="relative overflow-hidden min-h-[280px] sm:min-h-[360px] flex items-end md:items-center border-b border-[#244B3A]/10 bg-[#F7F4ED]">
        <img
          src="/images/hero-about.jpg"
          alt="About VRKSA Botanical Skincare"
          className="absolute inset-0 w-full h-full object-cover object-[82%_center] md:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F4ED]/95 via-[#F7F4ED]/80 to-[#F7F4ED]/35 md:bg-gradient-to-r md:from-[#F7F4ED]/95 md:via-[#F7F4ED]/68 md:to-transparent" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-14 pt-14 pb-8 sm:py-16 relative z-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244B3A] mb-1">
              <button onClick={() => navigate({ name: 'home' })} className="hover:underline cursor-pointer">
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]" />
              <span className="text-[#292B28]/70">About Us</span>
            </div>

            <div className="pt-1">
              <span className="eyebrow-script block w-fit">About VRKSA</span>
              <h1 className="font-serif text-[34px] sm:text-5xl lg:text-6xl font-medium text-[#292B28] max-w-2xl leading-tight mt-1.5">
                Where Centuries-Old Botanicals Meet Modern Science
              </h1>
            </div>
            <p className="text-xs sm:text-base text-[#292B28]/80 max-w-md leading-relaxed">
              A deeper connection between Beauty, Wellness & Nature.
            </p>
          </div>
        </div>
      </section>

      {/* PureGlow Asymmetric Collage + Brand Story */}
      <section className="bg-white py-12 sm:py-20">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 grid grid-cols-12 gap-3.5 sm:gap-5 items-center">
              <div className="col-span-6">
                <div className="h-full min-h-[215px] max-h-[255px] sm:max-h-none sm:aspect-[3/4.5] rounded-xl overflow-hidden bg-[#EFE9DC] shadow-md">
                  <img
                    src={faceWash.images[1] ?? faceWash.images[0]}
                    alt="VRKSA Botanical Formulation"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="col-span-6 flex flex-col justify-between gap-3 sm:gap-5">
                <div>
                  <p className="font-serif text-3xl sm:text-6xl font-bold text-[#292B28] leading-none">100%</p>
                  <p className="font-serif text-xs sm:text-xl font-semibold text-[#292B28] mt-1">Clean Botanical Purity</p>
                </div>
                <div className="aspect-[4/3.2] max-h-[175px] sm:max-h-none sm:aspect-[4/4.3] rounded-xl overflow-hidden bg-[#EFE9DC] shadow-md">
                  <img
                    src={serum.images[1] ?? serum.images[0]}
                    alt="VRKSA HydraGlow Serum"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="eyebrow-script">Welcome to VRKSA</span>
                <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#292B28] mt-2 leading-tight">
                  The Magic Lies in the Balance
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#292B28]/75 leading-relaxed">
                {BRAND.sanskritMeaning}
              </p>

              <p className="text-sm sm:text-base text-[#292B28]/75 leading-relaxed">
                At VRKSA, we believe that you don’t have to choose between herbal goodness & scientific efficacy—combining
                centuries-old botanicals with gentle, skin-safe molecules for smoother, hydrated, brightened skin.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                {[
                  'Anti-Oxidants Cosmetics',
                  'Elegance in Every Drop',
                  'Real People, Real Reviews, Real Results',
                  '100% Satisfaction Guarantee',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm font-serif font-medium text-[#292B28]">
                    <span className="w-6 h-6 rounded-full bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => navigate({ name: 'shop' })}
                  className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#244B3A] text-[#F7F4ED] text-sm font-semibold hover:bg-[#193629] cursor-pointer"
                >
                  <span>Shop Formulations</span>
                  <span className="w-8 h-8 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Formulation Pillars */}
      <section className="bg-[#F7F4ED] py-14 sm:py-20 border-t border-[#244B3A]/10">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 space-y-12">
          <div className="grid md:grid-cols-2 gap-7">
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#244B3A]/10 space-y-3 shadow-2xs">
              <span className="eyebrow-script">Our Mission</span>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#244B3A]">
                Purpose-Driven Daily Self-Care
              </h3>
              <p className="text-sm sm:text-base text-[#292B28]/80 leading-relaxed">
                To craft extraordinary skincare and oral care products with nature’s most potent botanicals and modern
                science—enriching your daily ritual with visible, gentle results.
              </p>
            </div>

            <div className="bg-[#244B3A] text-[#F7F4ED] rounded-2xl p-8 sm:p-10 space-y-3 shadow-xl">
              <span className="font-script text-2xl text-[#D4BF92] border-b border-[#B69A65] pb-0.5 inline-block">
                Our Vision
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white">
                Effortless Wellness & Radiant Skin
              </h3>
              <p className="text-sm sm:text-base text-[#DCE3D6] leading-relaxed">
                To lead an era where clean beauty, comfort, and clinical effectiveness work seamlessly together—making
                luxury skincare an effortless daily joy.
              </p>
            </div>
          </div>

          {/* 3 Formulation Pillars */}
          <div>
            <div className="mb-8">
              <span className="eyebrow-script">Confidence Meets Care</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#292B28] mt-1">
                Our 3 Formulation Pillars
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  icon: Droplets,
                  title: 'Botanical Heritage',
                  desc: 'Time-tested extracts like Moringa, Licorice, Mulberry, Neem, and Alum chosen for calm daily compatibility.',
                },
                {
                  step: '02',
                  icon: FlaskConical,
                  title: 'Clinical Precision',
                  desc: 'Harmonized with Niacinamide, Ceramides, Alpha-Arbutin, Tranexamic Acid, and Nano-Hydroxyapatite.',
                },
                {
                  step: '03',
                  icon: Sparkles,
                  title: 'Lightweight Everyday Comfort',
                  desc: 'Non-greasy, fast-absorbing, and zero white cast textures engineered for humid Indian weather.',
                },
              ].map(({ step, icon: Icon, title, desc }) => (
                <div key={step} className="bg-white rounded-2xl p-7 border border-[#244B3A]/10 space-y-3 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#DCE3D6] text-[#244B3A]">
                      Step {step}
                    </span>
                    <Icon className="w-5 h-5 text-[#B69A65]" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#292B28]">{title}</h3>
                  <p className="text-sm text-[#292B28]/75 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { navigate } = useStore();
  const [sent, setSent] = useState(false);

  return (
    <div>
      {/* Contact Hero Banner with Full-Bleed Responsive Background Image (Mobile + Desktop) */}
      <section className="relative overflow-hidden min-h-[280px] sm:min-h-[360px] flex items-end md:items-center border-b border-[#244B3A]/10 bg-[#F7F4ED]">
        <img
          src="/images/hero-contact.jpg"
          alt="Contact VRKSA Skincare Care"
          className="absolute inset-0 w-full h-full object-cover object-[82%_center] md:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F4ED]/95 via-[#F7F4ED]/80 to-[#F7F4ED]/35 md:bg-gradient-to-r md:from-[#F7F4ED]/95 md:via-[#F7F4ED]/68 md:to-transparent" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-14 pt-14 pb-8 sm:py-16 relative z-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244B3A] mb-1">
              <button onClick={() => navigate({ name: 'home' })} className="hover:underline cursor-pointer">
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]" />
              <span className="text-[#292B28]/70">Contact</span>
            </div>

            <div className="pt-1">
              <span className="eyebrow-script block w-fit">We Are Happy To Help</span>
              <h1 className="font-serif text-[34px] sm:text-5xl lg:text-6xl font-medium text-[#292B28] mt-1.5">
                Contact VRKSA Care
              </h1>
            </div>
            <p className="text-xs sm:text-base text-[#292B28]/80 max-w-xl">
              Questions about choosing the right skincare routine, tracking your order, or product ingredients? Our care
              team is right here.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards + Message Form */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Info Blocks (Matching PureGlow Square Forest Icon Style) */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="eyebrow-script">Reach Out</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#292B28] mt-1">
                  Direct Customer Support
                </h2>
              </div>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-[#F7F4ED] border border-[#244B3A]/12 hover:border-[#244B3A]/35 transition-colors group"
                >
                  <span className="w-13 h-13 rounded-xl bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0 group-hover:bg-[#B69A65] group-hover:text-[#292B28] transition-colors">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#292B28]">Email Support</p>
                    <p className="text-sm text-[#244B3A] font-medium">{BRAND.email}</p>
                  </div>
                </a>

                <a
                  href="tel:+918651413100"
                  className="flex items-center gap-4 p-5 rounded-2xl bg-[#F7F4ED] border border-[#244B3A]/12 hover:border-[#244B3A]/35 transition-colors group"
                >
                  <span className="w-13 h-13 rounded-xl bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0 group-hover:bg-[#B69A65] group-hover:text-[#292B28] transition-colors">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#292B28]">Phone & WhatsApp Care</p>
                    <p className="text-sm text-[#244B3A] font-medium">
                      {BRAND.phone} • {BRAND.secondaryPhone}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#F7F4ED] border border-[#244B3A]/12">
                  <span className="w-13 h-13 rounded-xl bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#292B28]">Support Hours</p>
                    <p className="text-sm text-[#292B28]/75">Mon – Sat: 10:00 AM – 7:00 PM IST</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#F7F4ED] border border-[#244B3A]/12">
                  <span className="w-13 h-13 rounded-xl bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#292B28]">Pan-India Free Shipping</p>
                    <p className="text-sm text-[#292B28]/75">Free shipping on all orders • 3–7 business days • COD</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Editorial Form Card */}
            <div className="lg:col-span-7 bg-[#F7F4ED] rounded-2xl p-7 sm:p-10 lg:p-12 border border-[#244B3A]/12 shadow-sm">
              {sent ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-[#244B3A] mx-auto" />
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292B28]">
                    Message Received!
                  </h3>
                  <p className="text-sm sm:text-base text-[#292B28]/75 max-w-md mx-auto">
                    Thank you for reaching out. Our skincare care team will reply within 24 hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="px-6 py-2.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-semibold cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-5"
                >
                  <div>
                    <span className="eyebrow-script">Send A Note</span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#292B28] mt-1">
                      How Can We Help Your Skin?
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#292B28]/75 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#244B3A]/15 text-sm outline-none focus:border-[#244B3A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#292B28]/75 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#244B3A]/15 text-sm outline-none focus:border-[#244B3A]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#292B28]/75 mb-1.5">Phone (Optional)</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#244B3A]/15 text-sm outline-none focus:border-[#244B3A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#292B28]/75 mb-1.5">Topic</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-white border border-[#244B3A]/15 text-sm outline-none focus:border-[#244B3A]">
                        <option>Skincare Routine Advice</option>
                        <option>Order & Delivery Tracking</option>
                        <option>Product & Ingredient Inquiry</option>
                        <option>Returns & Refunds</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#292B28]/75 mb-1.5">Your Message *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your skin concern or order question..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#244B3A]/15 text-sm outline-none focus:border-[#244B3A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 pl-7 pr-2 py-2.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-sm font-semibold hover:bg-[#193629] shadow-lg cursor-pointer"
                  >
                    <span>Send Message</span>
                    <span className="w-9 h-9 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* Deep-link views kept available if visited directly from homepage cards */
export const RitualPage: React.FC = () => {
  const { addToCart } = useStore();
  const tanSystem = PRODUCTS.find((p) => p.handle === 'vrksa-tan-defence-system')!;
  const steps = [
    {
      num: 'Step 01',
      title: 'Cleanse — Day & Night Face Wash',
      icon: Droplets,
      desc: 'Removes dirt, sweat, excess oil, and melanin-laden dead skin cells without stripping your moisture barrier.',
      product: PRODUCTS.find((p) => p.handle === 'vrksa-day-night-face-wash')!,
    },
    {
      num: 'Step 02',
      title: 'Repair — HydraGlow Face Serum',
      icon: Sparkles,
      desc: 'Lightweight Alpha-Arbutin, Niacinamide, Mulberry & Licorice fade dark spots, tan, and dullness fast.',
      product: PRODUCTS.find((p) => p.handle === 'hydraglow-face-serum')!,
    },
    {
      num: 'Step 03',
      title: 'Protect — Radiant Shield SPF 50++++',
      icon: Sun,
      desc: 'Zero white cast UVA + UVB + Blue Light protection fused with triple Ceramides and Tranexamic Acid.',
      product: PRODUCTS.find((p) => p.handle === 'radiant-shield-spf-50-cream')!,
    },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 py-16 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="eyebrow-script">Cleanse • Repair • Protect</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#292B28]">The Complete VRKSA Ritual</h1>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={() => addToCart(tanSystem, 1, true)}
            className="px-6 py-3.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#193629] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" /> Add 4-Piece Tan Defence • ₹2,999
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {steps.map(({ num, title, icon: Icon, desc, product }) => (
          <div key={num} className="space-y-4">
            <div className="p-5 rounded-2xl bg-[#EFE9DC] border border-[#244B3A]/10">
              <div className="flex items-center justify-between text-xs font-bold text-[#244B3A] uppercase tracking-wider">
                <span>{num}</span>
                <Icon className="w-4 h-4 text-[#B69A65]" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#292B28] mt-1">{title}</h3>
              <p className="text-xs sm:text-sm text-[#292B28]/75 mt-1">{desc}</p>
            </div>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export const CaresPage: React.FC = () => <AboutPage />;

export const JournalPage: React.FC<{ slug?: string }> = ({ slug }) => {
  const { navigate } = useStore();
  const activeArticle = slug ? JOURNAL_ARTICLES.find((a) => a.slug === slug) : null;

  if (activeArticle) {
    const recProducts = activeArticle.recommendedHandles
      .map((h) => PRODUCTS.find((p) => p.handle === h))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

    return (
      <div className="max-w-4xl mx-auto px-6 py-14 space-y-8">
        <button
          onClick={() => navigate({ name: 'home' })}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244B3A] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </button>

        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B69A65]">
            {activeArticle.category} • {activeArticle.date} • {activeArticle.readTime}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#292B28] leading-tight">
            {activeArticle.title}
          </h1>
        </div>

        <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-[#EFE9DC]">
          <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-5 text-base text-[#292B28]/85 leading-relaxed bg-white p-6 sm:p-10 rounded-2xl border border-[#244B3A]/10">
          <p className="font-medium text-lg text-[#244B3A]">{activeArticle.excerpt}</p>
          {activeArticle.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {recProducts.length > 0 && (
          <div className="space-y-4 pt-4">
            <h2 className="font-serif text-3xl font-medium text-[#292B28]">Featured in This Article</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {recProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 py-14 space-y-10">
      <div>
        <span className="eyebrow-script">Latest Blog</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#292B28] mt-1">
          Skincare Tips & Routines
        </h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {JOURNAL_ARTICLES.map((art) => (
          <button
            key={art.slug}
            onClick={() => navigate({ name: 'journal', slug: art.slug })}
            className="group text-left bg-white rounded-xl overflow-hidden border border-[#244B3A]/10 hover:shadow-lg transition-all flex flex-col cursor-pointer"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#EFE9DC]">
              <img
                src={art.image}
                alt={art.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 space-y-2">
              <span className="text-xs font-bold text-[#B69A65] uppercase tracking-wider">
                {art.category} • {art.date}
              </span>
              <h2 className="font-serif text-2xl font-medium text-[#292B28] group-hover:text-[#244B3A]">
                {art.title}
              </h2>
              <p className="text-xs text-[#292B28]/75 line-clamp-3">{art.excerpt}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
