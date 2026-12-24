'use client';

import React, { useState } from 'react';
import { X, QrCode, Copy, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '@/lib/brandConfig';
import { formatINR } from '@/lib/format';

export default function QrPaymentModal({ item, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const whatsappMessage = `नमस्ते जाकिर भाई! मैंने "${item.title}" (${item.typeLabel || 'AI डिजिटल प्रोडक्ट'}) के लिए ${formatINR(item.priceInr)} का UPI पेमेंट कर दिया है। कृपया वेरिफाई करके मुझे असली फ़ाइल/प्रॉम्प्ट भेज दीजिए। मैं स्क्रीनशॉट भेज रहा हूँ।`;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="UPI QR पेमेंट"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-brand-gold/40 bg-brand-surface p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="बंद करें"
          className="absolute right-4 top-4 rounded-full border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:border-brand-gold hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 flex items-center gap-2">
          <span className="badge-gold">
            <QrCode className="h-3.5 w-3.5" />
            UPI QR पेमेंट
          </span>
        </div>

        <h3 className="text-xl font-bold text-white">{item.title}</h3>
        <p className="mt-1 text-sm text-brand-muted">
          नीचे दिया गया QR कोड स्कैन करके पेमेंट करें और स्क्रीनशॉट सीधे व्हाट्सएप पर भेजें।
        </p>

        {/* कीमत कार्ड */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
          <span className="text-sm text-slate-300">कुल भुगतान राशि</span>
          <span className="text-2xl font-extrabold text-brand-gold">{formatINR(item.priceInr)}</span>
        </div>

        {/* डेमो QR कोड ब्लॉक (बाद में अपनी असली QR इमेज public/images/upi-qr.png में रख दें) */}
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-brand-gold/45 bg-white p-4 text-slate-900">
          <svg
            viewBox="0 0 180 180"
            className="h-44 w-44"
            role="img"
            aria-label="डेमो UPI QR कोड प्लेसहोल्डर"
          >
            <rect width="180" height="180" fill="#ffffff" rx="8" />
            {/* Corner finders */}
            <rect x="12" y="12" width="44" height="44" fill="#0B0F19" rx="4" />
            <rect x="20" y="20" width="28" height="28" fill="#ffffff" rx="2" />
            <rect x="26" y="26" width="16" height="16" fill="#0B0F19" rx="2" />

            <rect x="124" y="12" width="44" height="44" fill="#0B0F19" rx="4" />
            <rect x="132" y="20" width="28" height="28" fill="#ffffff" rx="2" />
            <rect x="138" y="26" width="16" height="16" fill="#0B0F19" rx="2" />

            <rect x="12" y="124" width="44" height="44" fill="#0B0F19" rx="4" />
            <rect x="20" y="132" width="28" height="28" fill="#ffffff" rx="2" />
            <rect x="26" y="138" width="16" height="16" fill="#0B0F19" rx="2" />

            {/* Stylized data dots */}
            <rect x="68" y="16" width="10" height="10" fill="#0B0F19" />
            <rect x="86" y="16" width="10" height="10" fill="#0B0F19" />
            <rect x="104" y="26" width="10" height="10" fill="#0B0F19" />
            <rect x="68" y="36" width="16" height="10" fill="#0B0F19" />
            <rect x="92" y="44" width="12" height="12" fill="#0B0F19" />
            <rect x="20" y="72" width="14" height="10" fill="#0B0F19" />
            <rect x="44" y="72" width="12" height="12" fill="#0B0F19" />
            <rect x="122" y="72" width="16" height="10" fill="#0B0F19" />
            <rect x="148" y="76" width="18" height="12" fill="#0B0F19" />
            <rect x="20" y="96" width="10" height="16" fill="#0B0F19" />
            <rect x="40" y="98" width="16" height="12" fill="#0B0F19" />
            <rect x="126" y="96" width="12" height="16" fill="#0B0F19" />
            <rect x="148" y="102" width="16" height="10" fill="#0B0F19" />
            <rect x="68" y="128" width="14" height="12" fill="#0B0F19" />
            <rect x="92" y="128" width="16" height="10" fill="#0B0F19" />
            <rect x="120" y="128" width="12" height="14" fill="#0B0F19" />
            <rect x="142" y="136" width="22" height="10" fill="#0B0F19" />
            <rect x="68" y="152" width="24" height="12" fill="#0B0F19" />
            <rect x="104" y="152" width="14" height="14" fill="#0B0F19" />
            <rect x="132" y="156" width="32" height="10" fill="#0B0F19" />

            {/* Center Gold Badge */}
            <rect x="64" y="64" width="52" height="52" rx="10" fill="#F59E0B" />
            <text
              x="90"
              y="96"
              textAnchor="middle"
              fontSize="18"
              fontWeight="800"
              fill="#0B0F19"
            >
              QR
            </text>
          </svg>
          <p className="mt-2 text-center text-xs font-semibold text-slate-700">
            डेमो QR कोड — बाद में अपना असली UPI QR यहाँ जोड़ें
          </p>
        </div>

        {/* UPI ID कॉपी */}
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5">
          <div className="min-w-0">
            <p className="text-[11px] text-slate-400">UPI ID (डेमो)</p>
            <p className="truncate text-sm font-semibold text-white">{BRAND_CONFIG.upiId}</p>
          </div>
          <button
            type="button"
            onClick={copyUpi}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-brand-gold hover:border-brand-gold"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'कॉपी हुआ' : 'कॉपी करें'}
          </button>
        </div>

        {/* सुरक्षा नोट */}
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-emerald-500/10 px-3 py-2.5 text-xs text-emerald-200">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            सुरक्षित डिलीवरी: पेमेंट वेरिफाई होते ही आपको असली प्रॉम्प्ट / AI एजेंट सीधे व्हाट्सएप पर मिल जाएगा।
          </span>
        </div>

        <a
          href={getWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp mt-4 w-full"
        >
          <MessageCircle className="h-4 w-4" />
          पेमेंट स्क्रीनशॉट व्हाट्सएप पर भेजें
        </a>
      </div>
    </div>
  );
}
