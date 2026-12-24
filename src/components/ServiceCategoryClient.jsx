'use client';

import React from 'react';
import Link from 'next/link';
import { getServiceCategories, getServices } from '@/lib/i18nData';
import { usePreferences } from '@/components/PreferencesContext';
import ServiceCard from '@/components/ServiceCard';

export default function ServiceCategoryClient({ category }) {
  const { lang } = usePreferences();
  const categories = getServiceCategories(lang);
  const currentCat = categories.find((c) => c.slug === category) || categories[0];
  const catServices = getServices(lang).filter((s) => s.category === category);

  return (
    <div className="container-app py-12">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/services/${cat.slug}`}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
              cat.slug === category
                ? 'border-brand-gold bg-brand-gold text-slate-950'
                : 'border-slate-700 bg-brand-surface text-slate-300 hover:border-brand-gold/60'
            }`}
          >
            {cat.title}
          </Link>
        ))}
      </div>

      <div className={`mt-6 rounded-3xl border ${currentCat.borderColor} bg-gradient-to-br ${currentCat.accent} p-6 sm:p-10`}>
        <span className="badge-gold">{currentCat.badge}</span>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">{currentCat.title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-200 sm:text-base">{currentCat.subtitle}</p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {catServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
