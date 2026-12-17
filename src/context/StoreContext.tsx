import React, { createContext, useContext, useEffect, useState } from 'react';
import { BRAND, PRODUCTS } from '../data/vrksaData';
import { CartItem, PolicyId, Product, RouteView } from '../types';

interface StoreContextValue {
  route: RouteView;
  navigate: (next: RouteView) => void;
  cart: CartItem[];
  isBagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  checkoutItems: CartItem[];
  openCheckout: (directProduct?: Product, quantity?: number) => void;
  closeCheckout: () => void;
  addToCart: (product: Product, qty?: number, openDrawer?: boolean) => void;
  updateQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  promoCode: string;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  totalItems: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseHashToRoute(): RouteView {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash) return { name: 'home' };
  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'product' && parts[1]) return { name: 'product', handle: parts[1] };
  if (parts[0] === 'shop') return { name: 'shop', concern: parts[1] };
  if (parts[0] === 'ritual') return { name: 'ritual' };
  if (parts[0] === 'cares') return { name: 'cares' };
  if (parts[0] === 'about') return { name: 'about' };
  if (parts[0] === 'journal') return { name: 'journal', slug: parts[1] };
  if (parts[0] === 'contact') return { name: 'contact' };
  if (
    parts[0] === 'policy' &&
    (parts[1] === 'shipping' || parts[1] === 'refund' || parts[1] === 'privacy' || parts[1] === 'terms')
  ) {
    return { name: 'policy', id: parts[1] as PolicyId };
  }
  return { name: 'home' };
}

function routeToHash(r: RouteView): string {
  switch (r.name) {
    case 'home':
      return '#/';
    case 'shop':
      return r.concern ? `#/shop/${r.concern}` : '#/shop';
    case 'product':
      return `#/product/${r.handle}`;
    case 'ritual':
      return '#/ritual';
    case 'cares':
      return '#/cares';
    case 'about':
      return '#/about';
    case 'journal':
      return r.slug ? `#/journal/${r.slug}` : '#/journal';
    case 'contact':
      return '#/contact';
    case 'policy':
      return `#/policy/${r.id}`;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteView>(() => parseHashToRoute());
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('vrksa_cart_v1');
      if (saved) {
        const parsed: { id: string; quantity: number }[] = JSON.parse(saved);
        return parsed
          .map((item) => {
            const product = PRODUCTS.find((p) => p.id === item.id);
            return product ? { product, quantity: item.quantity } : null;
          })
          .filter((x): x is CartItem => x !== null);
      }
    } catch {
      // ignore storage issues
    }
    return [];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('vrksa_wishlist_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isBagOpen, setBagOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [directCheckoutItems, setDirectCheckoutItems] = useState<CartItem[] | null>(null);
  const [promoCode, setPromoCode] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        'vrksa_cart_v1',
        JSON.stringify(cart.map((c) => ({ id: c.product.id, quantity: c.quantity })))
      );
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('vrksa_wishlist_v1', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const navigate = (next: RouteView) => {
    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addToCart = (product: Product, qty = 1, openDrawer = true) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    if (openDrawer) {
      setBagOpen(true);
    } else {
      showToast(`Added ${product.shortTitle} to your bag`);
    }
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: qty } : item))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
  };

  const applyPromo = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === BRAND.promoCode) {
      setPromoCode(BRAND.promoCode);
      return { ok: true, message: 'UNLOCK30 applied! 30% OFF Tan Defence & 10% OFF other essentials.' };
    }
    if (normalized === 'VRKSA10') {
      setPromoCode('VRKSA10');
      return { ok: true, message: 'VRKSA10 applied! 10% welcome savings unlocked.' };
    }
    return { ok: false, message: 'Invalid code. Try UNLOCK30 for instant savings!' };
  };

  const removePromo = () => setPromoCode('');

  const openCheckout = (directProduct?: Product, quantity = 1) => {
    if (directProduct) {
      setDirectCheckoutItems([{ product: directProduct, quantity }]);
    } else {
      setDirectCheckoutItems(null);
    }
    setBagOpen(false);
    setCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setCheckoutOpen(false);
    setDirectCheckoutItems(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from saved rituals' : 'Saved to your wishlist');
      return next;
    });
  };

  const activeItems = directCheckoutItems ?? cart;
  const subtotal = activeItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const computeDiscount = (items: CartItem[]) => {
    if (!promoCode) return 0;
    if (promoCode === BRAND.promoCode) {
      return Math.round(
        items.reduce((acc, item) => {
          const rate = item.product.handle === 'vrksa-tan-defence-system' ? 0.3 : 0.1;
          return acc + item.product.price * item.quantity * rate;
        }, 0)
      );
    }
    if (promoCode === 'VRKSA10') {
      return Math.round(items.reduce((acc, item) => acc + item.product.price * item.quantity * 0.1, 0));
    }
    return 0;
  };

  const discountAmount = computeDiscount(activeItems);
  const shippingFee = 0;
  const netAfterDiscount = Math.max(0, subtotal - discountAmount);
  const total = netAfterDiscount + shippingFee;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        cart,
        isBagOpen,
        setBagOpen,
        isCheckoutOpen,
        checkoutItems: activeItems,
        openCheckout,
        closeCheckout,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        promoCode,
        applyPromo,
        removePromo,
        subtotal,
        discountAmount,
        shippingFee,
        total,
        totalItems,
        wishlist,
        toggleWishlist,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
