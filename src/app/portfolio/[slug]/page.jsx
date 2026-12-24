import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MessageCircle, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '@/lib/seedData';
import { formatINR } from '@/lib/format';
import { getWhatsAppUrl } from '@/lib/brandConfig';

export async function generateStaticParams() {
  return PORTFOLIO_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = PORTFOLIO_ITEMS.find((p) => p.slug === slug);
  if (!item) return { title: 'प्रोजेक्ट नहीं मिला' };
  return {
    title: item.title,
    description: item.excerpt,
  };
}

export default async function PortfolioDetailPage({ params }) {
  const { slug } = await params;
  const item = PORTFOLIO_ITEMS.find((p) => p.slug === slug);
  if (!item) notFound();

  const related = PORTFOLIO_ITEMS.filter(
    (p) => p.category === item.category && p.slug !== item.slug
  ).slice(0, 3);

  return (
    <div className="container-app py-12">
      <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-brand-gold hover:underline">
        <ArrowLeft className="h-4 w-4" /> पोर्टफोलियो पर वापस जाएं
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-3xl border border-brand-border bg-slate-950">
            <img
              src={item.image}
              alt={item.title}
              className="mx-auto max-h-[520px] w-full object-contain"
            />
            <div className="border-t border-slate-800/80 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-white">
                  {item.tag}
                </span>
                <span className="rounded-full bg-brand-gold px-3 py-1 text-xs font-bold text-slate-950">
                  {item.resultMetric}
                </span>
                <span className="text-xs text-slate-400">{item.style} • {item.clientName}</span>
              </div>
              <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">{item.title}</h1>
            </div>
          </div>

          <div className="card-dark mt-6 p-6">
            <h2 className="text-lg font-bold text-white">प्रोजेक्ट का पूरा विवरण</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.excerpt}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.details}</p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="card-dark border-brand-gold/40 p-6">
            <span className="badge-gold">ऐसा ही प्रोजेक्ट बनवाएं</span>
            <h2 className="mt-3 text-xl font-bold text-white">{item.title}</h2>
            <p className="mt-2 text-sm text-brand-muted">अनुमानित शुरुआती कीमत</p>
            <div className="mt-1 text-3xl font-extrabold text-brand-gold">{formatINR(item.priceHint)}</div>

            <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4 text-sm text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                आपके ब्रांड के अनुसार 100% कस्टम डिज़ाइन
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                हिंदी व इंग्लिश दोनों में आसान सपोर्ट
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                समय पर डिलीवरी और फ्री रिवीजन
              </li>
            </ul>

            <div className="mt-6 space-y-3">
              <a
                href={getWhatsAppUrl(`नमस्ते जाकिर भाई! मुझे "${item.title}" जैसा प्रोजेक्ट बनवाना है।`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full"
              >
                <MessageCircle className="h-4 w-4" />
                व्हाट्सएप पर ऑर्डर करें
              </a>
              <Link href="/book-project" className="btn-gold w-full">
                बुकिंग फॉर्म भरें
              </Link>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <div className="mt-14">
          <h3 className="text-xl font-bold text-white">अन्य संबंधित काम</h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {related.map((rel) => (
              <Link key={rel.id} href={`/portfolio/${rel.slug}`} className="card-dark-hover p-5">
                <span className="text-xs font-semibold text-brand-gold">{rel.tag}</span>
                <h4 className="mt-1 text-base font-bold text-white">{rel.title}</h4>
                <p className="mt-1 text-xs text-brand-muted">{rel.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
