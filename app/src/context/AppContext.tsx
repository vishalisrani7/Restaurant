import React, { createContext, useContext, useState } from 'react';
import { INITIAL_CART, type CartItem } from '../data/seed';

interface AppContextValue {
  cart: CartItem[];
  cartCount: number;
  addToCart: (item: CartItem) => void;
  updateCartQty: (index: number, delta: number) => void;
  activeOrderId: string;
  placeOrder: () => void;
  rewardPoints: number;
  redeemPoints: (cost: number) => boolean;
  addRewardPoints: (pts: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [activeOrderId, setActiveOrderId] = useState('#AR-408');
  const [rewardPoints, setRewardPoints] = useState(285);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.menuItemId === item.menuItemId && c.note === item.note);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
        return next;
      }
      return [...prev, item];
    });
  };

  const updateCartQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((c, i) => (i === index ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const placeOrder = () => {
    setActiveOrderId(`#AR-${409 + Math.floor(Math.random() * 10)}`);
  };

  const redeemPoints = (cost: number) => {
    if (rewardPoints < cost) return false;
    setRewardPoints((p) => p - cost);
    return true;
  };

  const addRewardPoints = (pts: number) => setRewardPoints((p) => p + pts);

  return (
    <AppContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        updateCartQty,
        activeOrderId,
        placeOrder,
        rewardPoints,
        redeemPoints,
        addRewardPoints,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
