'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, ArrowLeft } from 'lucide-react';
import { BRAND_CONFIG } from '@/lib/brandConfig';
import { usePreferences } from '@/components/PreferencesContext';

export default function TermsPage() {
  const { lang } = usePreferences();
  const en = lang === 'en';

  return (
    <div className="container-app max-w-4xl py-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-brand-gold hover:underline">
        <ArrowLeft className="h-4 w-4" />
        {en ? 'Back to Home' : 'होम पेज पर वापस जाएं'}
      </Link>

      <div className="card-dark mt-6 p-6 sm:p-10">
        <span className="badge-gold">
          <FileText className="h-3.5 w-3.5" />
          {en ? 'Terms & Conditions' : 'नियम और शर्तें'}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white">
          {en ? 'Terms of Service' : 'सेवा की शर्तें (Terms & Conditions)'}
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          {BRAND_CONFIG.domain} • {BRAND_CONFIG.brandEnglish}
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-base font-bold text-white">
              {en ? '1. Services & Pricing' : '1. सेवाएं और कीमत'}
            </h2>
            <p className="mt-1.5">
              {en
                ? 'Website prices shown on the Budget Calculator and Packages pages are starting estimates. Final quotes are confirmed based on your exact requirements before starting work.'
                : 'बजट कैलकुलेटर और पैकेज पेज पर दिखाई गई कीमतें शुरुआती अनुमान हैं। अंतिम कीमत आपके काम की पूरी ज़रूरत समझने के बाद तय की जाएगी।'}
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">
              {en ? '2. Digital Products (Prompts & AI Agents)' : '2. डिजिटल प्रॉम्प्ट्स और AI एजेंट्स'}
            </h2>
            <p className="mt-1.5">
              {en
                ? 'Paid AI prompts and agents are delivered digitally after payment verification. Because they are digital items, they are non-refundable once delivered and meant for personal/client use, not resale.'
                : 'पेड AI प्रॉम्प्ट्स और एजेंट्स पेमेंट वेरिफाई होते ही डिजिटल रूप से भेज दिए जाते हैं। डिजिटल उत्पाद होने के कारण डिलीवरी के बाद रिफंड नहीं होगा, और इन्हें आगे बेचने की अनुमति नहीं है।'}
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">
              {en ? '3. Delivery & Revisions' : '3. डिलीवरी और बदलाव (Revisions)'}
            </h2>
            <p className="mt-1.5">
              {en
                ? 'Every project includes reasonable revisions as listed in the selected package. Larger scope changes beyond the agreed plan may carry extra charges.'
                : 'हर चुने हुए पैकेज में बताए गए अनुसार छोटे बदलाव (Revisions) शामिल हैं। तय प्लान से बाहर बड़े बदलावों पर अलग शुल्क लग सकता है।'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
