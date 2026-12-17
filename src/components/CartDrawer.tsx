import React, { useState } from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { BRAND, PRODUCTS } from '../data/vrksaData';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isBagOpen,
    setBagOpen,
    updateQty,
    removeFromCart,
    addToCart,
    promoCode,
    applyPromo,
    removePromo,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    totalItems,
    openCheckout,
    navigate,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);

  if (!isBagOpen) return null;

  const shipProgress = 100;

  const upsellCandidates = PRODUCTS.filter((p) => !cart.some((c) => c.product.id === p.id)).slice(0, 3);

  const handleApply = (code: string) => {
    const res = applyPromo(code);
    setPromoMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCodeInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#193629]/55 backdrop-blur-sm transition-opacity"
        onClick={() => setBagOpen(false)}
      />

      <aside className="relative w-full max-w-[440px] bg-white h-full shadow-2xl flex flex-col justify-between z-10 border-l border-[#244B3A]/15">
        {/* Top Forest Green Header + Shipping Progress */}
        <div>
          <div className="px-5 sm:px-6 py-4 bg-[#244B3A] text-[#F7F4ED] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#D4BF92]" />
              <h2 className="font-serif text-2xl font-medium">Your Ritual Bag</h2>
              {totalItems > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#B69A65] text-[#292B28] text-[11px] font-bold">
                  {totalItems}
                </span>
              )}
            </div>
            <button
              onClick={() => setBagOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close bag"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-5 sm:px-6 py-3.5 bg-[#F7F4ED] border-b border-[#244B3A]/10 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#292B28]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#244B3A]" />
                Free Shipping on All Orders Across India!
              </span>
              <span className="text-[11px] font-semibold text-[#244B3A]">COD Available</span>
            </div>
            <div className="h-1.5 bg-[#DCE3D6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#244B3A] transition-all duration-500 rounded-full"
                style={{ width: `${Math.max(8, shipProgress)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5 bg-white">
          {cart.length === 0 ? (
            <div className="text-center py-12 space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F7F4ED] border border-[#244B3A]/10 flex items-center justify-center text-[#244B3A]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <p className="font-serif text-3xl font-medium text-[#292B28]">Your bag is empty</p>
                <p className="text-xs sm:text-sm text-[#292B28]/65 max-w-xs mx-auto leading-relaxed">
                  Explore VRKSA’s botanical skincare and oral care essentials crafted for radiant daily confidence.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 max-w-xs mx-auto pt-1">
                <button
                  onClick={() => {
                    setBagOpen(false);
                    navigate({ name: 'shop' });
                  }}
                  className="inline-flex items-center justify-between pl-6 pr-2 py-2 rounded-full bg-[#244B3A] text-[#F7F4ED] text-xs font-semibold hover:bg-[#193629] cursor-pointer"
                >
                  <span>Browse All Formulations</span>
                  <span className="w-8 h-8 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Cart Line Items */}
              <div className="divide-y divide-[#244B3A]/10">
                {cart.map(({ product, quantity }) => (
                  <div key={product.id} className="py-4 first:pt-0 flex gap-3.5 items-center">
                    <button
                      onClick={() => {
                        setBagOpen(false);
                        navigate({ name: 'product', handle: product.handle });
                      }}
                      className="w-20 h-24 rounded-xl overflow-hidden bg-[#EFE9DC] shrink-0 cursor-pointer border border-[#244B3A]/10"
                    >
                      <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <button
                            onClick={() => {
                              setBagOpen(false);
                              navigate({ name: 'product', handle: product.handle });
                            }}
                            className="text-left cursor-pointer"
                          >
                            <h4 className="font-serif text-lg font-semibold text-[#292B28] leading-snug hover:text-[#244B3A] truncate">
                              {product.shortTitle}
                            </h4>
                          </button>
                          <p className="text-[11px] uppercase tracking-wider text-[#292B28]/55 font-medium">
                            {product.size}
                          </p>
                        </div>

                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="p-1.5 rounded-lg text-[#292B28]/40 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-[#244B3A]/20 bg-[#F7F4ED]">
                          <button
                            onClick={() => updateQty(product.id, quantity - 1)}
                            className="p-1.5 px-2.5 text-[#244B3A] hover:bg-[#244B3A]/10 rounded-l-full cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-[#292B28]">{quantity}</span>
                          <button
                            onClick={() => updateQty(product.id, quantity + 1)}
                            className="p-1.5 px-2.5 text-[#244B3A] hover:bg-[#244B3A]/10 rounded-r-full cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-bold text-[#244B3A]">
                            ₹{(product.price * quantity).toLocaleString('en-IN')}
                          </span>
                          {product.compareAtPrice && (
                            <span className="ml-1.5 text-[11px] text-[#292B28]/45 line-through">
                              ₹{(product.compareAtPrice * quantity).toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Box */}
              <div className="p-4 rounded-2xl bg-[#F7F4ED] border border-[#244B3A]/12 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#244B3A] inline-flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#B69A65]" />
                    Promo Code
                  </span>
                  {!promoCode && (
                    <button
                      onClick={() => handleApply(BRAND.promoCode)}
                      className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#B69A65]/25 text-[#244B3A] hover:bg-[#B69A65]/45 transition-colors cursor-pointer"
                    >
                      Tap to apply {BRAND.promoCode}
                    </button>
                  )}
                </div>

                {promoCode ? (
                  <div className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-[#244B3A]/20">
                    <span className="text-xs font-bold text-[#244B3A]">
                      ✓ {promoCode} applied (Saved ₹{discountAmount.toLocaleString('en-IN')})
                    </span>
                    <button
                      onClick={removePromo}
                      className="text-xs font-medium text-[#292B28]/60 hover:text-red-600 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Enter UNLOCK30 or VRKSA10"
                      className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#244B3A]/15 text-xs outline-none focus:border-[#244B3A]"
                    />
                    <button
                      onClick={() => handleApply(codeInput)}
                      className="px-4 py-2 rounded-xl bg-[#244B3A] text-[#F7F4ED] text-xs font-semibold hover:bg-[#193629] cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                )}

                {promoMsg && (
                  <p className={`text-[11px] font-medium ${promoMsg.ok ? 'text-[#244B3A]' : 'text-amber-700'}`}>
                    {promoMsg.text}
                  </p>
                )}
              </div>

              {/* Horizontal Pair With Your Ritual Strip */}
              {upsellCandidates.length > 0 && (
                <div className="space-y-2.5 pt-1">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#292B28]/60">
                    Pair With Your Ritual
                  </p>
                  <div className="flex overflow-x-auto no-scrollbar gap-2.5 pb-1">
                    {upsellCandidates.map((u) => (
                      <div
                        key={u.id}
                        className="min-w-[235px] shrink-0 flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-[#F7F4ED] border border-[#244B3A]/10"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img src={u.images[0]} alt="" className="w-11 h-12 rounded-lg object-cover shrink-0" />
                          <div className="min-w-0">
                            <p className="font-serif text-sm font-semibold text-[#292B28] truncate">
                              {u.shortTitle}
                            </p>
                            <p className="text-xs font-bold text-[#244B3A]">₹{u.price}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => addToCart(u, 1, true)}
                          className="px-3 py-1.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-[11px] font-semibold hover:bg-[#193629] transition-colors cursor-pointer shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sticky Checkout Summary Footer */}
        {cart.length > 0 && (
          <div className="p-5 sm:p-6 bg-[#F7F4ED] border-t border-[#244B3A]/12 space-y-4">
            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between text-[#292B28]/70">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#244B3A] font-semibold">
                  <span>Promo Savings ({promoCode})</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-[#292B28]/70">
                <span>Express Shipping</span>
                <span className="font-semibold text-[#244B3A]">
                  {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between items-baseline text-base font-bold text-[#292B28] pt-2.5 border-t border-[#244B3A]/15">
                <span>Total Payable</span>
                <span className="font-serif text-2xl text-[#244B3A]">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={() => openCheckout()}
              className="w-full inline-flex items-center justify-between pl-6 pr-2 py-2 rounded-full bg-[#244B3A] text-[#F7F4ED] font-semibold text-sm hover:bg-[#193629] shadow-lg shadow-[#244B3A]/20 transition-all cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4BF92]" />
                Proceed to Simple Checkout
              </span>
              <span className="w-9 h-9 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <p className="text-[11px] text-center text-[#292B28]/60">
              UPI • Cards • NetBanking • Cash on Delivery • 3-Day Returns
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
