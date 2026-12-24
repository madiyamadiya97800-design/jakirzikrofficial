'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calculator, Zap, Clock, ArrowRight, MessageCircle, Check } from 'lucide-react';
import { CALCULATOR_SERVICES, calculateProjectBudget } from '@/lib/calculator';
import { formatINR } from '@/lib/format';
import { getWhatsAppUrl } from '@/lib/brandConfig';
import { usePreferences } from '@/components/PreferencesContext';

const CALC_EN = {
  website: { title: 'Website Development', subtitle: 'Next.js, mobile-friendly, fast & SEO-ready website', unitLabel: 'pages/sections' },
  scripts: { title: 'YouTube Script Writing', subtitle: 'AI research + high-retention hook & strong story', unitLabel: 'scripts' },
  thumbnails: { title: 'YouTube Thumbnail Design', subtitle: 'High-CTR eye-catching AI + graphic thumbnails', unitLabel: 'thumbnails' },
  videos: { title: 'AI Video Creation & Editing', subtitle: 'Reels/Shorts or long YouTube video editing', unitLabel: 'videos' },
  agent: { title: 'Custom AI Agent / Prompt Setup', subtitle: 'Personal AI automation or prompt pack for your work', unitLabel: 'agents' },
};

export default function ProjectBudgetCalculatorPage() {
  const { lang } = usePreferences();
  const en = lang === 'en';
  const [selectedIds, setSelectedIds] = useState(['website', 'scripts']);
  const [quantities, setQuantities] = useState({
    website: 5,
    scripts: 4,
    thumbnails: 4,
    videos: 2,
    agent: 1,
  });
  const [express, setExpress] = useState(false);

  const toggleService = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const result = useMemo(
    () => calculateProjectBudget({ selectedIds, quantities, express }),
    [selectedIds, quantities, express]
  );

  const localizedBreakdown = result.breakdown.map((b) =>
    en && CALC_EN[b.id] ? { ...b, title: CALC_EN[b.id].title, unitLabel: CALC_EN[b.id].unitLabel } : b
  );

  const estimateLabel = `${formatINR(result.minBudget)} – ${formatINR(result.maxBudget)}`;
  const waMessage = `नमस्ते जाकिर भाई! मैंने आपकी वेबसाइट के बजट कैलकुलेटर से अनुमान निकाला है:\n${localizedBreakdown
    .map((b) => `• ${b.title} (${b.qty} ${b.unitLabel}): ${formatINR(b.amount)}`)
    .join('\n')}\nअनुमानित कुल बजट: ${estimateLabel}\nडिलीवरी: लगभग ${result.deliveryDays} दिन`;

  return (
    <div className="container-app py-12">
      <div className="max-w-2xl">
        <span className="badge-gold">
          <Calculator className="h-3.5 w-3.5" /> {en ? 'Interactive Tool' : 'इंटरैक्टिव टूल'}
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          {en ? 'Project Budget Calculator' : 'प्रोजेक्ट बजट कैलकुलेटर'}
        </h1>
        <p className="mt-2 text-sm text-brand-muted sm:text-base">
          {en
            ? 'Select the services you need and adjust quantities — get an instant INR estimate and delivery time.'
            : 'नीचे अपनी ज़रूरत की सेवाएं चुनिए और संख्या सेट कीजिए—तुरंत अनुमानित खर्च (₹ में) और समय पता चल जाएगा।'}
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {CALCULATOR_SERVICES.map((service) => {
            const active = selectedIds.includes(service.id);
            const qty = quantities[service.id] ?? service.defaultQty;
            const title = en && CALC_EN[service.id] ? CALC_EN[service.id].title : service.title;
            const subtitle = en && CALC_EN[service.id] ? CALC_EN[service.id].subtitle : service.subtitle;
            const unitLabel = en && CALC_EN[service.id] ? CALC_EN[service.id].unitLabel : service.unitLabel;

            return (
              <div
                key={service.id}
                className={`card-dark p-5 transition ${active ? 'border-brand-gold/60 bg-amber-500/5' : ''}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className="flex flex-1 items-start gap-3 text-left"
                  >
                    <div
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        active
                          ? 'border-brand-gold bg-brand-gold text-slate-950'
                          : 'border-slate-600 bg-slate-950'
                      }`}
                    >
                      {active ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : null}
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">{title}</h2>
                      <p className="mt-0.5 text-xs text-brand-muted">{subtitle}</p>
                    </div>
                  </button>
                  <span className="shrink-0 text-xs font-bold text-brand-gold">
                    {formatINR(service.unitPrice)} / {unitLabel}
                  </span>
                </div>

                {active ? (
                  <div className="mt-4 flex items-center gap-4 border-t border-slate-800/80 pt-3">
                    <label className="shrink-0 text-xs font-semibold text-slate-300">
                      {en ? 'Quantity' : 'संख्या'} ({unitLabel}):{' '}
                      <strong className="text-brand-gold">{qty}</strong>
                    </label>
                    <input
                      type="range"
                      min={service.minQty}
                      max={service.maxQty}
                      value={qty}
                      onChange={(e) =>
                        setQuantities((prev) => ({ ...prev, [service.id]: Number(e.target.value) }))
                      }
                      className="w-full accent-amber-500"
                    />
                  </div>
                ) : null}
              </div>
            );
          })}

          <label className="card-dark flex cursor-pointer items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-3">
              <Zap className={`h-5 w-5 ${express ? 'text-brand-gold' : 'text-slate-400'}`} />
              <div>
                <div className="text-sm font-bold text-white">
                  {en ? 'Express Fast Delivery (+20%)' : 'एक्सप्रेस फास्ट डिलीवरी (+20%)'}
                </div>
                <div className="text-xs text-brand-muted">
                  {en ? 'Get your project completed faster than standard timeline' : 'प्रोजेक्ट को सामान्य से जल्दी पूरा करवाएं'}
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={express}
              onChange={(e) => setExpress(e.target.checked)}
              className="h-5 w-5 accent-amber-500"
            />
          </label>
        </div>

        <div className="lg:col-span-5">
          <div className="card-dark sticky top-24 border-brand-gold/40 p-6">
            <h2 className="text-lg font-bold text-white">
              {en ? 'Estimated Budget Summary' : 'अनुमानित बजट सारांश'}
            </h2>

            {localizedBreakdown.length === 0 ? (
              <p className="mt-4 text-sm text-slate-400">
                {en ? 'Select at least 1 service on the left to calculate.' : 'हिसाब देखने के लिए बाएँ तरफ़ से कम से कम 1 सेवा चुनिए।'}
              </p>
            ) : (
              <>
                <div className="mt-4 space-y-2.5 border-b border-slate-800 pb-4 text-sm">
                  {localizedBreakdown.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-2">
                      <span className="text-slate-300">
                        {item.title} ({item.qty} {item.unitLabel})
                      </span>
                      <span className="font-semibold text-white">{formatINR(item.amount)}</span>
                    </div>
                  ))}
                  {express ? (
                    <div className="flex items-center justify-between text-amber-300">
                      <span>{en ? 'Express Charge (+20%)' : 'एक्सप्रेस चार्ज (+20%)'}</span>
                      <span>{formatINR(result.expressCharge)}</span>
                    </div>
                  ) : null}
                </div>

                <div className="mt-4">
                  <div className="text-xs text-slate-400">
                    {en ? 'Estimated Total Range' : 'अनुमानित कुल रेंज'}
                  </div>
                  <div className="mt-1 text-2xl font-extrabold text-brand-gold sm:text-3xl">
                    {estimateLabel}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-emerald-300">
                    <Clock className="h-3.5 w-3.5" />
                    {en ? `Est. Delivery: ~${result.deliveryDays} days` : `अनुमानित डिलीवरी: लगभग ${result.deliveryDays} दिन`}
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Link
                    href={`/book-project?budget=${encodeURIComponent(estimateLabel)}`}
                    className="btn-gold w-full"
                  >
                    {en ? 'Book Project With This Estimate' : 'इस अनुमान के साथ प्रोजेक्ट बुक करें'}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={getWhatsAppUrl(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {en ? 'Send Estimate on WhatsApp' : 'यह बजट व्हाट्सएप पर भेजें'}
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
