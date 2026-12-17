import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  Smartphone,
  Tag,
  Truck,
  Wallet,
  X,
} from 'lucide-react';
import { BRAND } from '../data/vrksaData';
import { useStore } from '../context/StoreContext';

export const ExpressCheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    closeCheckout,
    checkoutItems,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    promoCode,
    applyPromo,
    removePromo,
    clearCart,
  } = useStore();

  const [step, setStep] = useState<'details' | 'payment' | 'confirmed'>('details');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [upiApp, setUpiApp] = useState<'gpay' | 'phonepe' | 'paytm'>('gpay');
  const [upiId, setUpiId] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [orderId, setOrderId] = useState('');
  const [error, setError] = useState('');

  if (!isCheckoutOpen) return null;

  const pinReady = /^\d{6}$/.test(pin);

  const handleApplyPromo = (code: string) => {
    const res = applyPromo(code);
    setPromoFeedback(res.message);
    if (res.ok) setPromoInput('');
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^\d{10}$/.test(phone.replace(/\D/g, '').slice(-10))) {
      setError('Please enter your full name and a valid 10-digit mobile number.');
      return;
    }
    if (!pinReady || !address.trim()) {
      setError('Please enter a valid 6-digit PIN code and street address.');
      return;
    }
    setError('');
    setStep('payment');
  };

  const handlePlaceOrder = () => {
    const generatedId = `VRK-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setStep('confirmed');
    clearCart();
  };

  const handleClose = () => {
    setStep('details');
    setError('');
    setPromoFeedback(null);
    closeCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6">
      <div className="fixed inset-0 bg-[#193629]/60 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full max-w-4xl bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-[#244B3A]/15 overflow-hidden max-h-[94dvh] flex flex-col z-10">
        {/* Top Brand & Step Header */}
        <div className="px-5 sm:px-7 py-4 bg-[#244B3A] text-[#F7F4ED] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <img
              src={BRAND.logoUrl}
              alt="VRKSA"
              className="h-7 w-auto object-contain brightness-0 invert"
            />
            <span className="h-4 w-px bg-white/25 hidden sm:inline-block" />
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#DCE3D6]">
              <Lock className="w-3.5 h-3.5 text-[#D4BF92]" />
              Simple 2-Step Checkout
            </span>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmed' ? (
          <div className="p-6 sm:p-10 overflow-y-auto bg-[#F7F4ED] text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#DCE3D6] text-[#244B3A] flex items-center justify-center shadow-inner">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B69A65]">
                Order Confirmed • {orderId}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#292B28]">
                Thank you, {name || 'Friend'}!
              </h3>
              <p className="text-sm text-[#292B28]/75 max-w-md mx-auto">
                Your VRKSA ritual is confirmed for express dispatch to <strong>{address}</strong>, PIN{' '}
                <strong>{pin}</strong>.
              </p>
            </div>

            {/* Order Dispatch Summary Card */}
            <div className="max-w-lg mx-auto p-6 rounded-2xl bg-[#244B3A] text-[#F7F4ED] text-left relative overflow-hidden border border-[#B69A65]/50 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-widest text-[#D4BF92] font-bold">
                  VRKSA Express Dispatch
                </span>
                <Truck className="w-5 h-5 text-[#A9B7A0]" />
              </div>
              <p className="font-serif text-2xl font-medium text-white mt-2">
                Preparing Your Skincare Ritual
              </p>
              <p className="text-xs sm:text-sm text-[#DCE3D6] mt-2 leading-relaxed">
                Your order confirmation and live tracking updates will be sent via WhatsApp and Email as soon as your
                package leaves our studio.
              </p>
              <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-[#D4BF92]">
                <span>Recipient: {name || 'VRKSA Customer'}</span>
                <span>PIN: {pin}</span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="inline-flex items-center gap-3 pl-7 pr-2 py-2.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-sm font-semibold hover:bg-[#193629] cursor-pointer"
            >
              <span>Continue Exploring VRKSA</span>
              <span className="w-8 h-8 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 overflow-y-auto flex-1">
            {/* LEFT COLUMN: Form / Payment */}
            <div className="lg:col-span-7 p-5 sm:p-8 bg-white space-y-6 order-2 lg:order-1">
              {/* Step Indicator Pills */}
              <div className="flex items-center gap-2 pb-4 border-b border-[#244B3A]/10">
                <button
                  type="button"
                  onClick={() => step === 'payment' && setStep('details')}
                  className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full transition-colors ${
                    step === 'details'
                      ? 'bg-[#244B3A] text-[#F7F4ED]'
                      : 'bg-[#DCE3D6] text-[#244B3A] cursor-pointer'
                  }`}
                >
                  <span>1</span>
                  <span>Delivery</span>
                </button>
                <span className="h-px w-6 bg-[#244B3A]/20" />
                <div
                  className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full ${
                    step === 'payment' ? 'bg-[#244B3A] text-[#F7F4ED]' : 'bg-[#F7F4ED] text-[#292B28]/50'
                  }`}
                >
                  <span>2</span>
                  <span>Payment</span>
                </div>
              </div>

              {step === 'details' && (
                <form onSubmit={handleContinue} className="space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#292B28]">
                      Where should we deliver?
                    </h3>
                    <p className="text-xs text-[#292B28]/65 mt-0.5">
                      Fast pan-India dispatch • Cash on Delivery available
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#292B28]/80 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F4ED]/65 border border-[#244B3A]/15 text-sm outline-none focus:bg-white focus:border-[#244B3A] focus:ring-2 focus:ring-[#244B3A]/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#292B28]/80 mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit WhatsApp number"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F4ED]/65 border border-[#244B3A]/15 text-sm outline-none focus:bg-white focus:border-[#244B3A] focus:ring-2 focus:ring-[#244B3A]/10 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#292B28]/80 mb-1.5">PIN Code *</label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-[#244B3A] absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          maxLength={6}
                          required
                          value={pin}
                          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                          placeholder="6-digit PIN (e.g. 560001)"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7F4ED]/65 border border-[#244B3A]/15 text-sm outline-none focus:bg-white focus:border-[#244B3A] focus:ring-2 focus:ring-[#244B3A]/10 transition-all"
                        />
                      </div>
                      {pinReady && (
                        <p className="text-[11px] font-semibold text-[#244B3A] mt-1.5 inline-flex items-center gap-1">
                          <Truck className="w-3.5 h-3.5" /> Express delivery in 2–4 days • COD Eligible
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#292B28]/80 mb-1.5">
                        Email (Order Receipt)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F4ED]/65 border border-[#244B3A]/15 text-sm outline-none focus:bg-white focus:border-[#244B3A] focus:ring-2 focus:ring-[#244B3A]/10 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#292B28]/80 mb-1.5">
                        House / Street / Landmark *
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Flat 402, Green Park Residency, MG Road"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F4ED]/65 border border-[#244B3A]/15 text-sm outline-none focus:bg-white focus:border-[#244B3A] focus:ring-2 focus:ring-[#244B3A]/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#292B28]/80 mb-1.5">City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bengaluru"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F4ED]/65 border border-[#244B3A]/15 text-sm outline-none focus:bg-white focus:border-[#244B3A] focus:ring-2 focus:ring-[#244B3A]/10 transition-all"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-between pl-7 pr-2.5 py-2.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-sm font-semibold hover:bg-[#193629] shadow-lg shadow-[#244B3A]/15 transition-all cursor-pointer"
                  >
                    <span>Continue to Payment</span>
                    <span className="w-9 h-9 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </form>
              )}

              {step === 'payment' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#292B28]">
                        Choose Payment Mode
                      </h3>
                      <p className="text-xs text-[#292B28]/65 mt-0.5">
                        Delivering to <strong>{name}</strong> • {city ? `${city}, ` : ''}PIN {pin}
                      </p>
                    </div>
                    <button
                      onClick={() => setStep('details')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#244B3A] hover:underline cursor-pointer shrink-0"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Edit
                    </button>
                  </div>

                  <div className="space-y-3">
                    {/* UPI Option */}
                    <div
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        paymentMethod === 'upi'
                          ? 'bg-[#F7F4ED] border-[#244B3A] ring-2 ring-[#244B3A]/10'
                          : 'bg-white border-[#244B3A]/15 hover:border-[#244B3A]/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-xl bg-[#244B3A] text-[#F7F4ED] flex items-center justify-center shrink-0">
                            <Smartphone className="w-5 h-5" />
                          </span>
                          <div>
                            <span className="font-semibold text-sm text-[#292B28]">UPI Instant Pay</span>
                            <p className="text-xs text-[#292B28]/65">GPay, PhonePe, Paytm or any UPI app</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#DCE3D6] text-[#244B3A]">
                          Fastest
                        </span>
                      </div>

                      {paymentMethod === 'upi' && (
                        <div className="mt-3.5 pt-3 border-t border-[#244B3A]/10 space-y-2.5">
                          <div className="flex gap-2">
                            {(
                              [
                                { id: 'gpay', label: 'Google Pay' },
                                { id: 'phonepe', label: 'PhonePe' },
                                { id: 'paytm', label: 'Paytm' },
                              ] as const
                            ).map((app) => (
                              <button
                                key={app.id}
                                type="button"
                                onClick={() => setUpiApp(app.id)}
                                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                  upiApp === app.id
                                    ? 'bg-[#244B3A] text-[#F7F4ED] border-[#244B3A]'
                                    : 'bg-white text-[#292B28] border-[#244B3A]/15'
                                }`}
                              >
                                {app.label}
                              </button>
                            ))}
                          </div>
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="Optional UPI ID (e.g. name@okicici)"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#244B3A]/15 text-xs outline-none focus:border-[#244B3A]"
                          />
                        </div>
                      )}
                    </div>

                    {/* Card / Netbanking Option */}
                    <div
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                        paymentMethod === 'card'
                          ? 'bg-[#F7F4ED] border-[#244B3A] ring-2 ring-[#244B3A]/10'
                          : 'bg-white border-[#244B3A]/15 hover:border-[#244B3A]/35'
                      }`}
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#EFE9DC] text-[#244B3A] flex items-center justify-center shrink-0">
                        <CreditCard className="w-5 h-5" />
                      </span>
                      <div>
                        <span className="font-semibold text-sm text-[#292B28]">Credit / Debit Card / NetBanking</span>
                        <p className="text-xs text-[#292B28]/65">256-bit encrypted Razorpay checkout</p>
                      </div>
                    </div>

                    {/* COD Option */}
                    <div
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                        paymentMethod === 'cod'
                          ? 'bg-[#F7F4ED] border-[#244B3A] ring-2 ring-[#244B3A]/10'
                          : 'bg-white border-[#244B3A]/15 hover:border-[#244B3A]/35'
                      }`}
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#EFE9DC] text-[#244B3A] flex items-center justify-center shrink-0">
                        <Wallet className="w-5 h-5" />
                      </span>
                      <div>
                        <span className="font-semibold text-sm text-[#292B28]">Cash on Delivery (COD)</span>
                        <p className="text-xs text-[#292B28]/65">Pay by cash or UPI at your doorstep for PIN {pin}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    className="w-full inline-flex items-center justify-between pl-7 pr-2.5 py-2.5 rounded-full bg-[#244B3A] text-[#F7F4ED] text-sm font-semibold hover:bg-[#193629] shadow-lg shadow-[#244B3A]/20 transition-all cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#D4BF92]" />
                      {paymentMethod === 'cod'
                        ? `Confirm COD Order • ₹${total.toLocaleString('en-IN')}`
                        : `Pay ₹${total.toLocaleString('en-IN')} Securely`}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#292B28] text-[#F7F4ED] flex items-center justify-center">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Luxury Order Summary Sidebar */}
            <div className="lg:col-span-5 p-5 sm:p-7 bg-[#F7F4ED] border-b lg:border-b-0 lg:border-l border-[#244B3A]/10 flex flex-col justify-between gap-5 order-1 lg:order-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-xl font-semibold text-[#292B28]">Order Summary</h4>
                  <span className="text-xs font-bold text-[#244B3A] bg-[#DCE3D6] px-2.5 py-1 rounded-full">
                    {checkoutItems.reduce((s, i) => s + i.quantity, 0)} Item(s)
                  </span>
                </div>

                {/* Items List */}
                <div className="space-y-2.5 max-h-44 overflow-y-auto pr-1">
                  {checkoutItems.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white border border-[#244B3A]/10"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-[#EFE9DC] shrink-0">
                          <img src={product.images[0]} alt={product.shortTitle} className="w-full h-full object-cover" />
                          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#244B3A] text-white text-[10px] font-bold flex items-center justify-center">
                            {quantity}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif text-base font-semibold text-[#292B28] truncate">
                            {product.shortTitle}
                          </p>
                          <p className="text-[11px] text-[#292B28]/60">{product.size}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#244B3A] shrink-0">
                        ₹{(product.price * quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Promo Code Section */}
                <div className="p-3.5 rounded-xl bg-white border border-[#244B3A]/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#244B3A] inline-flex items-center gap-1">
                      <Tag className="w-3 h-3 text-[#B69A65]" /> Promo Code
                    </span>
                    {!promoCode && (
                      <button
                        type="button"
                        onClick={() => handleApplyPromo(BRAND.promoCode)}
                        className="text-[11px] font-bold text-[#244B3A] bg-[#EFE9DC] hover:bg-[#B69A65]/40 px-2.5 py-0.5 rounded-full cursor-pointer"
                      >
                        Apply {BRAND.promoCode}
                      </button>
                    )}
                  </div>

                  {promoCode ? (
                    <div className="flex items-center justify-between text-xs bg-[#DCE3D6]/60 px-3 py-2 rounded-lg text-[#244B3A] font-semibold">
                      <span>✓ {promoCode} applied (-₹{discountAmount})</span>
                      <button type="button" onClick={removePromo} className="text-[11px] underline cursor-pointer">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="UNLOCK30 or VRKSA10"
                        className="flex-1 px-3 py-1.5 rounded-lg bg-[#F7F4ED] border border-[#244B3A]/15 text-xs outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleApplyPromo(promoInput)}
                        className="px-3 py-1.5 rounded-lg bg-[#244B3A] text-white text-xs font-semibold cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {promoFeedback && <p className="text-[11px] text-[#244B3A] font-medium">{promoFeedback}</p>}
                </div>

                {/* Clean Formulation Trust Banner */}
                <div className="p-3 rounded-xl bg-[#244B3A] text-[#F7F4ED] flex items-center gap-2.5 text-xs">
                  <ShieldCheck className="w-4 h-4 text-[#D4BF92] shrink-0" />
                  <span>
                    Free Shipping Across India • <strong>3-Day Easy Returns</strong>
                  </span>
                </div>
              </div>

              {/* Totals Breakdown */}
              <div className="pt-4 border-t border-[#244B3A]/15 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between text-[#292B28]/75">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#244B3A] font-semibold">
                    <span>Promo Savings ({promoCode})</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#292B28]/75">
                  <span>Express Delivery</span>
                  <span className="font-semibold text-[#244B3A]">
                    {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between items-baseline text-base sm:text-lg font-bold text-[#292B28] pt-2.5 border-t border-[#244B3A]/15">
                  <span>Total Payable</span>
                  <span className="font-serif text-2xl text-[#244B3A]">₹{total.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-[11px] text-[#292B28]/60 text-center pt-1">
                  Tax included • Free Shipping • Razorpay Secured
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
