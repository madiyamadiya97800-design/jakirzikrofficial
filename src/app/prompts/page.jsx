'use client';

import React, { useMemo, useState } from 'react';
import { Sparkles, Copy, Check, Lock, QrCode, Search, Eye, X, ShieldCheck } from 'lucide-react';
import { getAiPrompts } from '@/lib/i18nData';
import { formatINR } from '@/lib/format';
import { useCart } from '@/components/CartContext';
import { usePreferences } from '@/components/PreferencesContext';

export default function PromptsPage() {
  const { openQrPayment, showToast } = useCart();
  const { lang } = usePreferences();
  const en = lang === 'en';
  const prompts = getAiPrompts(lang);

  const categories = useMemo(
    () =>
      en
        ? ['All', 'Thumbnail Image', 'Script Writing', 'Website UI', 'Video Visual']
        : ['सभी', 'थंबनेल इमेज', 'स्क्रिप्ट राइटिंग', 'वेबसाइट UI', 'वीडियो विज़ुअल'],
    [en]
  );

  const [categoryIndex, setCategoryIndex] = useState(0);
  const [pricingFilter, setPricingFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [activeFreePrompt, setActiveFreePrompt] = useState(null);
  const [copiedId, setCopiedId] = useState('');

  const selectedCategory = categories[categoryIndex] || categories[0];

  const filteredPrompts = useMemo(() => {
    return prompts.filter((p) => {
      if (categoryIndex !== 0 && p.category !== selectedCategory) return false;
      if (pricingFilter === 'free' && !p.isFree) return false;
      if (pricingFilter === 'paid' && p.isFree) return false;
      if (
        search.trim() &&
        !p.title.toLowerCase().includes(search.toLowerCase()) &&
        !p.description.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [prompts, categoryIndex, selectedCategory, pricingFilter, search]);

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      showToast(en ? 'Prompt copied! Paste it into your AI tool.' : 'प्रॉम्प्ट कॉपी हो गया! अब AI टूल में पेस्ट करें।');
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      showToast(en ? 'Failed to copy prompt.' : 'कॉपी करने में समस्या आई।');
    }
  };

  return (
    <div className="container-app py-12">
      <div className="rounded-3xl border border-brand-gold/30 bg-gradient-to-br from-amber-500/15 via-slate-900 to-slate-950 p-6 sm:p-10">
        <span className="badge-gold">
          <Sparkles className="h-3.5 w-3.5" /> {en ? 'AI Prompt Library' : 'AI प्रॉम्प्ट लाइब्रेरी'}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          {en ? 'Free & Premium AI Prompts' : 'फ्री और प्रीमियम AI प्रॉम्प्ट्स'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {en
            ? 'Battle-tested prompts for YouTube thumbnails, viral scripts, websites, and AI videos. Some are completely FREE, and premium bundles (₹50–₹500) unlock via UPI QR.'
            : 'यूट्यूब थंबनेल, वायरल हिंदी स्क्रिप्ट, वेबसाइट डिज़ाइन और AI वीडियो बनाने के लिए मेरे परीक्षित प्रॉम्प्ट्स। कुछ बिल्कुल फ्री हैं और प्रीमियम प्रॉम्प्ट्स ₹50 से ₹500 में QR कोड से खरीद सकते हैं।'}
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-200">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
          {en
            ? 'Paid prompts stay protected — delivered on WhatsApp right after QR payment verification.'
            : 'पेड प्रॉम्प्ट्स का असली टेक्स्ट सुरक्षित रखा जाता है—QR पेमेंट के बाद तुरंत व्हाट्सएप पर मिलेगा।'}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat, idx) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryIndex(idx)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                categoryIndex === idx
                  ? 'border-brand-gold bg-brand-gold text-slate-950'
                  : 'border-slate-700 bg-brand-surface text-slate-300 hover:border-brand-gold/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: en ? 'All' : 'सभी' },
            { id: 'free', label: en ? 'Free' : 'फ्री' },
            { id: 'paid', label: en ? 'Paid (₹50+)' : 'पेड (₹50+)' },
          ].map((pf) => (
            <button
              key={pf.id}
              type="button"
              onClick={() => setPricingFilter(pf.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                pricingFilter === pf.id
                  ? 'border-emerald-400 bg-emerald-500/15 text-emerald-300'
                  : 'border-slate-700 bg-slate-900 text-slate-300'
              }`}
            >
              {pf.label}
            </button>
          ))}

          <div className="relative min-w-[200px] flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={en ? 'Search prompts...' : 'प्रॉम्प्ट खोजें...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-dark !py-2 pl-9 text-xs"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPrompts.map((prm) => (
          <div key={prm.id} className="card-dark-hover flex flex-col overflow-hidden">
            <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
              <img
                src={prm.image}
                alt={prm.title}
                className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                <span className="rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                  {prm.category}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-extrabold shadow ${
                    prm.isFree ? 'bg-emerald-500 text-slate-950' : 'bg-brand-gold text-slate-950'
                  }`}
                >
                  {prm.isFree ? (en ? 'FREE' : 'फ्री') : formatINR(prm.priceInr)}
                </span>
              </div>
              {!prm.isFree ? (
                <div className="absolute bottom-2.5 right-2.5 rounded-full bg-slate-950/85 p-1.5 backdrop-blur">
                  <Lock className="h-4 w-4 text-brand-gold" />
                </div>
              ) : null}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="text-[11px] font-medium text-slate-400">
                {en ? 'Tool:' : 'टूल:'} {prm.tool}
              </div>
              <h2 className="mt-1 text-lg font-bold text-white">{prm.title}</h2>
              <p className="mt-1.5 flex-1 text-sm text-brand-muted">{prm.description}</p>

              {!prm.isFree && prm.features ? (
                <ul className="mt-3 space-y-1 border-t border-slate-800/80 pt-3 text-xs text-slate-300">
                  {prm.features.map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-5 flex gap-2">
                {prm.isFree ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveFreePrompt(prm)}
                      className="btn-outline flex-1 !py-2.5 !text-xs"
                    >
                      <Eye className="h-4 w-4" />
                      {en ? 'View Prompt' : 'प्रॉम्प्ट देखें'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(prm.id, prm.freePromptText)}
                      className="btn-whatsapp flex-1 !py-2.5 !text-xs"
                    >
                      {copiedId === prm.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copiedId === prm.id ? (en ? 'Copied' : 'कॉपी हुआ') : en ? 'Copy' : 'कॉपी करें'}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      openQrPayment({
                        title: prm.title,
                        priceInr: prm.priceInr,
                        typeLabel: en ? 'Premium AI Prompt' : 'प्रीमियम AI प्रॉम्प्ट',
                      })
                    }
                    className="btn-gold w-full !py-2.5 !text-xs"
                  >
                    <QrCode className="h-4 w-4" />
                    {en ? `Buy via QR (${formatINR(prm.priceInr)})` : `QR से खरीदें (${formatINR(prm.priceInr)})`}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeFreePrompt ? (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveFreePrompt(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-emerald-500/40 bg-brand-surface p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveFreePrompt(null)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full border border-slate-700 p-1.5 text-slate-300 hover:border-brand-gold"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="inline-flex rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
              {en ? 'FREE PROMPT' : 'फ्री प्रॉम्प्ट'}
            </span>
            <h3 className="mt-2 text-xl font-bold text-white">{activeFreePrompt.title}</h3>
            <p className="mt-1 text-xs text-slate-400">
              {en ? 'Tool:' : 'टूल:'} {activeFreePrompt.tool}
            </p>
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm leading-relaxed text-slate-100">
              {activeFreePrompt.freePromptText}
            </div>
            <button
              type="button"
              onClick={() => handleCopy(activeFreePrompt.id, activeFreePrompt.freePromptText)}
              className="btn-whatsapp mt-4 w-full"
            >
              {copiedId === activeFreePrompt.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copiedId === activeFreePrompt.id
                ? en ? 'Copied!' : 'कॉपी हो गया!'
                : en ? 'Copy Full Prompt' : 'पूरा प्रॉम्प्ट कॉपी करें'}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
