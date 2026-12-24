'use client';

import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useCart } from './CartContext';
import { formatINR, validateIndianPhone } from '@/lib/format';
import { getWhatsAppUrl } from '@/lib/brandConfig';

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeItem, updateQty, clearCart, totalAmount, showToast } =
    useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const [error, setError] = useState('');

  if (!isCartOpen) return null;

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('कृपया अपना नाम लिखें।');
      return;
    }
    if (!validateIndianPhone(phone)) {
      setError('कृपया सही 10 अंकों का मोबाइल नंबर लिखें।');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          items,
          totalAmount,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'ऑर्डर रिक्वेस्ट भेजने में समस्या आई।');
      } else {
        setOrderResult(data);
        showToast('ऑर्डर रिक्वेस्ट सेव हो गई!');
        clearCart();
      }
    } catch {
      setError('नेटवर्क समस्या। कृपया व्हाट्सएप पर सीधे संपर्क करें।');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = items
    .map((i) => `• ${i.name} × ${i.qty} (${formatINR(i.priceInr * i.qty)})`)
    .join('\n');

  return (
    <div
      className="fixed inset-0 z-[75] flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="सर्विस पैकेज कार्ट"
      onClick={() => setIsCartOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-brand-border bg-brand-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-brand-gold" />
            <h2 className="text-lg font-bold text-white">पैकेज कार्ट</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="कार्ट बंद करें"
            className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-brand-gold hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {orderResult ? (
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-5 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
              <h3 className="mt-3 text-lg font-bold text-white">ऑर्डर रिक्वेस्ट मिल गई!</h3>
              <p className="mt-1 text-sm text-emerald-100">
                आपका ऑर्डर नंबर: <strong className="text-brand-gold">{orderResult.orderCode}</strong>
              </p>
              <p className="mt-2 text-xs text-slate-300">
                डेमो मोड — अभी कोई वास्तविक पेमेंट नहीं काटा गया है। हम जल्द ही आपसे संपर्क करेंगे।
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderResult(null);
                  setIsCartOpen(false);
                }}
                className="btn-gold mt-5 w-full"
              >
                वेबसाइट पर वापस जाएं
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-12 w-12 text-slate-600" />
              <p className="mt-3 text-base font-semibold text-white">आपका कार्ट अभी खाली है</p>
              <p className="mt-1 text-sm text-brand-muted">
                वेबसाइट, स्क्रिप्ट, थंबनेल या वीडियो पैकेज यहाँ जोड़ें।
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-brand-muted">{item.tier || item.categoryLabel || 'पैकेज'}</p>
                    <p className="mt-1 text-sm font-bold text-brand-gold">
                      {formatINR(item.priceInr * item.qty)}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="हटाएं"
                      className="text-slate-400 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label="घटाएं"
                        className="rounded p-1 text-slate-300 hover:bg-slate-800"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-white">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label="बढ़ाएं"
                        className="rounded p-1 text-slate-300 hover:bg-slate-800"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Checkout Form */}
              <form onSubmit={handleCheckout} className="mt-5 space-y-3 border-t border-slate-800 pt-4">
                <p className="text-sm font-bold text-white">ऑर्डर रिक्वेस्ट भेजें (डेमो मोड)</p>
                <input
                  type="text"
                  placeholder="आपका पूरा नाम *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-dark"
                />
                <input
                  type="tel"
                  placeholder="10 अंकों का मोबाइल / व्हाट्सएप नंबर *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input-dark"
                />
                <input
                  type="email"
                  placeholder="ईमेल (वैकल्पिक)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-dark"
                />
                {error ? <p className="text-xs font-medium text-rose-400">{error}</p> : null}

                <div className="flex items-center justify-between py-1 text-sm">
                  <span className="text-slate-300">कुल अनुमानित राशि</span>
                  <span className="text-xl font-extrabold text-brand-gold">{formatINR(totalAmount)}</span>
                </div>

                <button type="submit" disabled={submitting} className="btn-gold w-full disabled:opacity-60">
                  {submitting ? 'भेजा जा रहा है...' : 'ऑर्डर रिक्वेस्ट भेजें'}
                </button>
                <a
                  href={getWhatsAppUrl(
                    `नमस्ते जाकिर भाई! मुझे ये पैकेज चाहिए:\n${whatsappSummary}\nकुल राशि: ${formatINR(totalAmount)}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  सीधे व्हाट्सएप पर ऑर्डर करें
                </a>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
