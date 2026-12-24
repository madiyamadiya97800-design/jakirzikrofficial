'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/brandConfig';
import { usePreferences } from './PreferencesContext';

export default function FloatingWhatsApp() {
  const { t } = usePreferences();

  return (
    <a
      href={getWhatsAppUrl('नमस्ते जाकिर भाई! मुझे वेबसाइट / स्क्रिप्ट / थंबनेल / AI प्रॉम्प्ट के बारे में जानकारी चाहिए।')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.waFloat}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">{t.waFloat}</span>
    </a>
  );
}
