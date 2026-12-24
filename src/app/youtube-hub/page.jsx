'use client';

import React, { useState } from 'react';
import { Youtube, Instagram, ExternalLink, Sparkles, Clock, Star, ChevronDown } from 'lucide-react';
import { BRAND_CONFIG } from '@/lib/brandConfig';
import { getInstagramReels, getYoutubeVideos } from '@/lib/i18nData';
import { usePreferences } from '@/components/PreferencesContext';

export default function YouTubeHubPage() {
  const { lang } = usePreferences();
  const en = lang === 'en';
  const videos = getYoutubeVideos(lang);
  const reels = getInstagramReels(lang);
  const [showAllReels, setShowAllReels] = useState(false);
  const visibleReels = showAllReels ? reels : reels.slice(0, 6);
  const remainingCount = Math.max(0, reels.length - 6);

  return (
    <div className="container-app py-12">
      {/* मुख्य हाईलाइट: इंस्टाग्राम (जाकिर खंडवा) — मेन अकाउंट सबसे ऊपर */}
      <div className="rounded-3xl border-2 border-pink-500/50 bg-gradient-to-br from-pink-500/15 via-slate-900 to-slate-950 p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-500 opacity-80 blur-sm" />
              <img
                src={BRAND_CONFIG.logoImage}
                alt={BRAND_CONFIG.brandName}
                className="relative h-20 w-20 rounded-full border-2 border-white object-cover"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-pink-500 px-3 py-1 text-[11px] font-bold text-white shadow">
                <Star className="h-3 w-3 fill-white" />
                {en ? 'Main Account • Instagram' : 'मेन अकाउंट • इंस्टाग्राम'}
              </span>
              <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                {en ? 'Jakir Khandwa' : BRAND_CONFIG.instagramName}
              </h1>
              <p className="mt-0.5 text-sm text-slate-300">
                {en ? `YouTube: Jakir Zikr Official` : `यूट्यूब: ${BRAND_CONFIG.youtubeName}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:opacity-95"
            >
              <Instagram className="h-4 w-4" />
              {en ? 'Follow Jakir Khandwa' : 'इंस्टाग्राम फॉलो करें — जाकिर खंडवा'}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={BRAND_CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/50 bg-rose-600/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-600/35"
            >
              <Youtube className="h-4 w-4 text-rose-400" />
              {en ? 'Subscribe YouTube' : 'यूट्यूब सब्सक्राइब करें'}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* यूट्यूब वीडियो सेक्शन — अभी डेमो प्ले बटन बंद, "जल्द आ रहे हैं" */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-white">
              {en ? 'YouTube Videos — Coming Soon' : 'ताज़ा यूट्यूब वीडियो — जल्द आ रहे हैं'}
            </h2>
            <p className="mt-1 text-sm text-brand-muted">
              {en
                ? 'Dedicated videos on script writing, thumbnails, and website development will be published here soon.'
                : 'स्क्रिप्ट राइटिंग, यूट्यूब थंबनेल और वेबसाइट डेवलपमेंट पर असली वीडियो जल्द यहाँ जोड़े जाएंगे।'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
            <Clock className="h-3.5 w-3.5" />
            {en ? 'Video Links Disabled (Coming Soon)' : 'वीडियो बटन अभी बंद है'}
          </span>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((vid) => (
            <div key={vid.id} className="card-dark overflow-hidden opacity-90">
              <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
                <img
                  src={vid.image}
                  alt={vid.title}
                  className="h-full w-full object-contain"
                />
                <div className="absolute right-2.5 top-2.5 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold text-amber-300 backdrop-blur">
                  {en ? 'Coming Soon' : 'जल्द आ रहा है'}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold text-white">{vid.title}</h3>
                <p className="mt-1 text-xs text-slate-400">
                  {en ? 'Video coming soon' : 'वीडियो जल्द अपलोड होगा'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* इंस्टाग्राम रील्स — जाकिर खंडवा */}
      <section className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-extrabold text-white">
            {en ? 'Instagram Reels — Jakir Khandwa' : `इंस्टाग्राम रील्स — ${BRAND_CONFIG.instagramName}`}
          </h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-pink-500/15 px-3 py-1 text-xs font-semibold text-pink-300">
            <Sparkles className="h-3.5 w-3.5" />
            {en ? 'Primary Social Handle' : 'मुख्य इंस्टाग्राम अकाउंट'}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleReels.map((reel) => {
            const embedUrl = reel.url
              ? `${reel.url.replace(/\/?$/, '/')}embed`
              : null;
            return (
              <div
                key={reel.id}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-brand-surface transition hover:border-pink-400/60"
              >
                {embedUrl ? (
                  <div className="relative w-full overflow-hidden bg-white">
                    <iframe
                      src={embedUrl}
                      title={reel.title}
                      className="h-[520px] w-full border-0"
                      loading="lazy"
                      allow="encrypted-media"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
                    <img
                      src={reel.image}
                      alt={reel.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 p-4">
                  <h3 className="truncate text-sm font-bold text-white">{reel.title}</h3>
                  <a
                    href={reel.url || BRAND_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-xs font-semibold text-pink-400 hover:underline"
                  >
                    {reel.likes} →
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        {remainingCount > 0 ? (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllReels((v) => !v)}
              className="btn-outline"
            >
              <ChevronDown
                className={`h-4 w-4 text-pink-400 transition ${showAllReels ? 'rotate-180' : ''}`}
              />
              {showAllReels
                ? en
                  ? 'Show Less Reels'
                  : 'कम रील्स दिखाएं'
                : en
                  ? `Load More Reels (+${remainingCount})`
                  : `और रील्स देखें (+${remainingCount})`}
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
