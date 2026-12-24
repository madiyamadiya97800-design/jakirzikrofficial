'use client';

import React from 'react';
import { Check, Clock, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCart } from './CartContext';
import { usePreferences } from './PreferencesContext';
import { formatINR } from '@/lib/format';
import { getWhatsAppUrl } from '@/lib/brandConfig';

export default function ServiceCard({ service }) {
  const { addItem } = useCart();
  const { lang } = usePreferences();
  const en = lang === 'en';

  return (
    <div
      className={`card-dark-hover relative flex h-full flex-col p-6 ${
        service.isPopular ? 'border-brand-gold/60 ring-1 ring-brand-gold/25' : ''
      }`}
    >
      {service.isPopular ? (
        <span className="absolute right-4 top-4 rounded-full bg-brand-gold px-3 py-0.5 text-[11px] font-extrabold text-slate-950">
          {en ? 'Most Popular' : 'सबसे लोकप्रिय'}
        </span>
      ) : null}

      <span className="inline-flex w-fit rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-[11px] font-semibold text-amber-300">
        {en ? `${service.tier} Package` : `${service.tier} पैकेज`}
      </span>

      <h3 className="mt-3 text-lg font-bold text-white">{service.name}</h3>
      <p className="mt-1.5 text-sm text-brand-muted">{service.summary}</p>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-brand-gold">{formatINR(service.priceInr)}</span>
        <span className="text-xs text-slate-400">{en ? 'starting demo price' : 'शुरुआती डेमो कीमत'}</span>
      </div>

      <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-300">
        <Clock className="h-3.5 w-3.5 text-emerald-400" />
        {en ? `Est. Delivery: ${service.deliveryDays} days` : `अनुमानित डिलीवरी: ${service.deliveryDays} दिन`}
      </div>

      <ul className="mt-4 flex-1 space-y-2 border-t border-slate-800/80 pt-4 text-sm text-slate-200">
        {service.features.map((feat, i) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 grid grid-cols-1 gap-2">
        <button
          type="button"
          onClick={() =>
            addItem({
              id: service.id,
              name: service.name,
              tier: service.tier,
              priceInr: service.priceInr,
            })
          }
          className="btn-gold w-full !py-2.5 !text-xs"
        >
          <ShoppingBag className="h-4 w-4" />
          {en ? 'Add to Cart' : 'कार्ट में जोड़ें'}
        </button>
        <a
          href={getWhatsAppUrl(
            `नमस्ते जाकिर भाई! मुझे "${service.name}" (${formatINR(service.priceInr)}) पैकेज के बारे में बात करनी है।`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline w-full !py-2.5 !text-xs"
        >
          <MessageCircle className="h-4 w-4 text-emerald-400" />
          {en ? 'Ask on WhatsApp' : 'व्हाट्सएप पर पूछें'}
        </a>
      </div>
    </div>
  );
}
