'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import QrPaymentModal from './QrPaymentModal';
import CartDrawer from './CartDrawer';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [qrItem, setQrItem] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('jakir_cart_v1');
      const savedFavs = localStorage.getItem('jakir_favs_v1');
      if (savedCart) setItems(JSON.parse(savedCart));
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('jakir_cart_v1', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem('jakir_favs_v1', JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const addItem = (item) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    showToast(`"${item.name}" पैकेज कार्ट में जुड़ गया!`);
    setIsCartOpen(true);
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const clearCart = () => setItems([]);

  const toggleFavorite = (slug) => {
    setFavorites((prev) => {
      const exists = prev.includes(slug);
      const next = exists ? prev.filter((s) => s !== slug) : [...prev, slug];
      showToast(exists ? 'पसंदीदा सूची से हटाया गया' : 'पसंदीदा सूची में सेव हो गया!');
      return next;
    });
  };

  const totalCount = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);
  const totalAmount = useMemo(
    () => items.reduce((sum, i) => sum + Number(i.priceInr || 0) * i.qty, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        favorites,
        totalCount,
        totalAmount,
        isCartOpen,
        setIsCartOpen,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        toggleFavorite,
        openQrPayment: (item) => setQrItem(item),
        closeQrPayment: () => setQrItem(null),
        showToast,
      }}
    >
      {children}
      <CartDrawer />
      <QrPaymentModal item={qrItem} onClose={() => setQrItem(null)} />
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-[90] -translate-x-1/2 rounded-full border border-brand-gold/50 bg-slate-900/95 px-5 py-2.5 text-sm font-medium text-white shadow-gold backdrop-blur"
        >
          {toast}
        </div>
      ) : null}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
