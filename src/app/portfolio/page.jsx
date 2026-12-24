'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Heart } from 'lucide-react';
import { getPortfolioItems } from '@/lib/i18nData';
import { formatINR } from '@/lib/format';
import { useCart } from '@/components/CartContext';
import { usePreferences } from '@/components/PreferencesContext';

export default function PortfolioPage() {
  const { favorites, toggleFavorite } = useCart();
  const { lang } = usePreferences();
  const en = lang === 'en';
  const allItems = getPortfolioItems(lang);

  const filterTabs = useMemo(
    () => [
      { id: 'all', label: en ? 'All Work' : 'सभी काम' },
      { id: 'web-development', label: en ? 'Websites' : 'वेबसाइट डेवलपमेंट' },
      { id: 'script-writing', label: en ? 'YouTube Scripts' : 'यूट्यूब स्क्रिप्ट्स' },
      { id: 'thumbnail-design', label: en ? 'Thumbnails' : 'थंबनेल डिज़ाइन' },
      { id: 'video-creation', label: en ? 'Videos' : 'वीडियो क्रिएशन' },
    ],
    [en]
  );

  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    return allItems.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (
        query.trim() &&
        !item.title.toLowerCase().includes(query.toLowerCase()) &&
        !item.excerpt.toLowerCase().includes(query.toLowerCase()) &&
        !item.tag.toLowerCase().includes(query.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [allItems, category, query]);

  return (
    <div className="container-app py-12">
      <div className="max-w-2xl">
        <span className="badge-gold">{en ? 'Portfolio' : 'पोर्टफोलियो'}</span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          {en ? 'Our Selected Work' : 'हमारा चुना हुआ काम'}
        </h1>
        <p className="mt-2 text-sm text-brand-muted sm:text-base">
          {en
            ? 'Browse demo samples of websites, YouTube scripts, thumbnails, and videos — filter by category.'
            : 'वेबसाइट्स, यूट्यूब स्क्रिप्ट्स, थंबनेल और वीडियो के डेमो नमूने देखें—अपनी ज़रूरत के हिसाब से फ़िल्टर करें।'}
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                category === tab.id
                  ? 'border-brand-gold bg-brand-gold text-slate-950'
                  : 'border-slate-700 bg-brand-surface text-slate-300 hover:border-brand-gold/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative md:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder={en ? 'Search projects...' : 'प्रोजेक्ट खोजें...'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-dark !py-2 pl-9 text-xs"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const isFav = favorites.includes(item.slug);
          return (
            <div key={item.id} className="card-dark-hover group flex flex-col overflow-hidden">
              <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between">
                  <span className="rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
                    {item.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(item.slug)}
                    aria-label={isFav ? 'Remove favorite' : 'Save favorite'}
                    className="rounded-full bg-black/65 p-1.5 text-white backdrop-blur hover:text-rose-400"
                  >
                    <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <Link href={`/portfolio/${item.slug}`}>
                  <h2 className="text-lg font-bold text-white transition group-hover:text-brand-gold">
                    {item.title}
                  </h2>
                </Link>
                <p className="mt-1.5 flex-1 text-sm text-brand-muted">{item.excerpt}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs">
                  <span className="text-slate-400">
                    {en ? 'From:' : 'डेमो कीमत:'} {formatINR(item.priceHint)}
                  </span>
                  <Link href={`/portfolio/${item.slug}`} className="font-bold text-brand-gold hover:underline">
                    {en ? 'View Details →' : 'पूरा विवरण →'}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="card-dark mt-8 p-10 text-center text-sm text-slate-400">
          {en ? 'No projects found for this filter.' : 'इस फ़िल्टर में कोई प्रोजेक्ट नहीं मिला। कृपया खोज बदलकर देखें।'}
        </div>
      ) : null}
    </div>
  );
}
