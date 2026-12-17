import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/vrksaData';
import { useStore } from '../context/StoreContext';

const QUESTIONS = [
  {
    id: 'concern',
    title: 'What is your #1 skin or wellness goal right now?',
    subtitle: 'Select what matters most to your daily confidence',
    options: [
      { id: 'tan', label: 'Fade Sun Tan & Dullness', desc: 'Restore an even, luminous complexion' },
      { id: 'hydration', label: 'Deep Hydration & Softness', desc: 'Calm dryness without heavy oiliness' },
      { id: 'protection', label: 'All-Day UV & Blue Light Shield', desc: 'Zero white cast outdoor & screen defense' },
      { id: 'oral', label: 'Gentle Enamel & Gum Care', desc: 'Botanical freshness without harsh burn' },
    ],
  },
  {
    id: 'skinType',
    title: 'How does your skin feel by midday?',
    subtitle: 'Helps us tailor your cleanse & serum balance',
    options: [
      { id: 'dry', label: 'Tight or Flaky', desc: 'Needs barrier nourishment & gentle cleansing' },
      { id: 'oily', label: 'Shiny in T-Zone / Acne-Prone', desc: 'Needs featherlight, non-comedogenic hydration' },
      { id: 'combo', label: 'Balanced / Combination', desc: 'Needs lightweight glow & daily UV protection' },
      { id: 'sensitive', label: 'Reactive / Easily Irritated', desc: 'Needs soothing botanicals & zero harsh sulfates' },
    ],
  },
  {
    id: 'style',
    title: 'How do you prefer to start your VRKSA ritual?',
    subtitle: 'Choose full-size power or travel-ready discovery',
    options: [
      { id: 'full', label: 'Complete 3-Step Full-Size Ritual', desc: 'Best results + free vanity pouch & 30% promo eligible' },
      { id: 'trial', label: 'Try First with the ₹299 Trial Kit', desc: 'Experience all 3 steps before upgrading' },
    ],
  },
];

export const RoutineQuiz: React.FC = () => {
  const { addToCart, openCheckout, navigate } = useStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const finished = step >= QUESTIONS.length;
  const currentQ = QUESTIONS[step];

  const handleSelect = (optionId: string) => {
    const next = { ...answers, [currentQ.id]: optionId };
    setAnswers(next);
    setStep((s) => s + 1);
  };

  const getRecommendation = () => {
    if (answers.concern === 'oral') {
      const toothpaste = PRODUCTS.find((p) => p.handle === 'supermint-alum-fresh-toothpaste')!;
      const wash = PRODUCTS.find((p) => p.handle === 'vrksa-day-night-face-wash')!;
      return {
        headline: 'Your Clean Daily Care Duo',
        summary: 'Gentle Alum & Nano-Hydroxyapatite oral wellness paired with pH-balanced botanical cleansing.',
        products: [toothpaste, wash],
      };
    }
    if (answers.style === 'trial') {
      const trial = PRODUCTS.find((p) => p.handle === 'start-your-skincare-journey-with-the-vrksa-trial-kit')!;
      return {
        headline: 'Your 3-Step Discovery Ritual',
        summary: 'Try Cleanse, HydraGlow & Radiant Shield SPF 50++++ in travel sizes for ₹299.',
        products: [trial],
      };
    }
    const bundle = PRODUCTS.find((p) => p.handle === 'vrksa-tan-defence-system')!;
    return {
      headline: 'The Complete VRKSA Tan Defence Ritual',
      summary:
        answers.skinType === 'dry' || answers.skinType === 'sensitive'
          ? 'Soothing Avocado & Allantoin cleansing + Beta-Glucan HydraGlow + Ceramide SPF 50++++ with zero white cast.'
          : 'Salicylic pore clarity + oil-balancing Niacinamide & Alpha-Arbutin + breathable non-greasy SPF 50++++.',
      products: [bundle],
    };
  };

  const rec = finished ? getRecommendation() : null;

  return (
    <div className="bg-[#244B3A] text-[#F7F4ED] rounded-[2rem] p-6 sm:p-10 lg:p-12 relative overflow-hidden shadow-xl">
      {/* Subtle Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#B69A65]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#A9B7A0]/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D4BF92] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Build Your Routine
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
              Find Your Personal VRKSA Ritual in 30 Seconds
            </h2>
          </div>

          {!finished ? (
            <div className="flex items-center gap-2">
              {QUESTIONS.map((q, idx) => (
                <span
                  key={q.id}
                  className={`h-2 rounded-full transition-all ${
                    idx === step ? 'w-8 bg-[#B69A65]' : idx < step ? 'w-4 bg-[#A9B7A0]' : 'w-4 bg-white/20'
                  }`}
                />
              ))}
              <span className="text-xs text-[#DCE3D6] ml-2">
                {step + 1}/{QUESTIONS.length}
              </span>
            </div>
          ) : (
            <button
              onClick={() => {
                setAnswers({});
                setStep(0);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4BF92] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!finished && currentQ ? (
            <motion.div
              key={currentQ.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-semibold">{currentQ.title}</h3>
                <p className="text-sm text-[#DCE3D6] mt-0.5">{currentQ.subtitle}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {currentQ.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleSelect(opt.id)}
                    className="text-left p-4 sm:p-5 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 hover:border-[#B69A65] transition-all group cursor-pointer"
                  >
                    <p className="font-semibold text-base text-[#F7F4ED] group-hover:text-[#D4BF92] transition-colors">
                      {opt.label}
                    </p>
                    <p className="text-xs text-[#DCE3D6] mt-1">{opt.desc}</p>
                  </button>
                ))}
              </div>

              {step > 0 && (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#DCE3D6] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to previous question
                </button>
              )}
            </motion.div>
          ) : (
            rec && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#F7F4ED] text-[#292B28] rounded-3xl p-5 sm:p-7 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#244B3A]/10 pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#244B3A]">
                      <CheckCircle2 className="w-4 h-4 text-[#244B3A]" /> Personalized Match
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292B28] mt-1">
                      {rec.headline}
                    </h3>
                    <p className="text-sm text-[#292B28]/75 mt-1">{rec.summary}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DCE3D6] text-[#244B3A] text-xs font-bold shrink-0">
                    <Sparkles className="w-3.5 h-3.5" /> Clean Daily Routine
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {rec.products.map((prod) => (
                    <div
                      key={prod.id}
                      className="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-[#244B3A]/10"
                    >
                      <button
                        onClick={() => navigate({ name: 'product', handle: prod.handle })}
                        className="w-20 h-24 rounded-xl overflow-hidden bg-[#EFE9DC] shrink-0 cursor-pointer"
                      >
                        <img src={prod.images[0]} alt={prod.title} className="w-full h-full object-cover" />
                      </button>
                      <div className="flex-1 min-w-0">
                        <button
                          onClick={() => navigate({ name: 'product', handle: prod.handle })}
                          className="text-left font-serif text-xl font-semibold text-[#292B28] hover:text-[#244B3A] cursor-pointer"
                        >
                          {prod.shortTitle}
                        </button>
                        <p className="text-xs text-[#292B28]/65">{prod.size}</p>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="font-bold text-[#244B3A]">₹{prod.price.toLocaleString('en-IN')}</span>
                          {prod.compareAtPrice && (
                            <span className="text-xs line-through text-[#292B28]/45">
                              ₹{prod.compareAtPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2 mt-2.5">
                          <button
                            onClick={() => addToCart(prod, 1, true)}
                            className="px-3 py-1.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-semibold hover:bg-[#193629] cursor-pointer"
                          >
                            + Add
                          </button>
                          <button
                            onClick={() => openCheckout(prod, 1)}
                            className="px-3 py-1.5 rounded-full bg-[#EFE9DC] text-[#244B3A] text-xs font-semibold hover:bg-[#B69A65] cursor-pointer"
                          >
                            Buy Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {rec.products.length > 1 && (
                  <button
                    onClick={() => {
                      rec.products.forEach((p, i) => addToCart(p, 1, i === rec.products.length - 1));
                    }}
                    className="w-full py-3.5 rounded-full bg-[#244B3A] text-[#F7F4ED] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#193629] cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add Complete Recommended Routine to Bag
                  </button>
                )}
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
