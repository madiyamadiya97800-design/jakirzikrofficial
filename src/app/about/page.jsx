'use client';

import React from 'react';
import Link from 'next/link';
import { MessageCircle, Code2, PenTool, Clapperboard, Bot, MapPin, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '@/lib/brandConfig';
import { usePreferences } from '@/components/PreferencesContext';

export default function AboutPage() {
  const { lang } = usePreferences();
  const en = lang === 'en';

  const steps = en
    ? [
        { num: '01', title: 'Quick Discussion', desc: 'Understand your goals and requirements clearly on WhatsApp or form.' },
        { num: '02', title: 'Plan & Budget', desc: 'Define clear timeline, scope, and transparent pricing.' },
        { num: '03', title: 'AI + Creative Build', desc: 'Craft fast, high-quality websites, scripts, or visuals using AI tools.' },
        { num: '04', title: 'Delivery & Support', desc: 'On-time delivery with friendly help for small tweaks.' },
      ]
    : [
        { num: '01', title: 'सीधी बातचीत', desc: 'व्हाट्सएप या फॉर्म पर आपका काम और लक्ष्य बिल्कुल आसान भाषा में समझना।' },
        { num: '02', title: 'प्लान व बजट', desc: 'स्पष्ट समय, काम की रूपरेखा और सही कीमत तय करना।' },
        { num: '03', title: 'AI + क्रिएटिव काम', desc: 'आधुनिक AI टूल्स और अनुभव से तेज़ व प्रीमियम डिज़ाइन/स्क्रिप्ट तैयार करना।' },
        { num: '04', title: 'डिलीवरी व सपोर्ट', desc: 'समय पर डिलीवरी और ज़रूरत पड़ने पर छोटे बदलावों में पूरा सहयोग।' },
      ];

  return (
    <div className="container-app py-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-brand-gold/40 to-sky-500/30 blur-lg" />
            <img
              src="/images/services-poster-updated.jpg"
              alt={`${BRAND_CONFIG.brandEnglish} — Web, AI & Creative Services`}
              className="relative w-full rounded-3xl border-2 border-brand-gold/70 object-cover shadow-2xl"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="badge-gold">{en ? 'About Me' : 'परिचय'}</span>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            {en ? 'Shaikh Jakir' : BRAND_CONFIG.brandName}{' '}
            <span className="text-brand-gold">({BRAND_CONFIG.brandEnglish})</span>
          </h1>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-emerald-300">
            <MapPin className="h-4 w-4" />
            {en ? 'Khandwa, Madhya Pradesh (Online Across India)' : BRAND_CONFIG.location}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            {en
              ? 'Hi! I am Shaikh Jakir. I use modern AI tools to deliver fast Website Development, engaging YouTube Script Writing, high-CTR thumbnail designs, and smart video creation.'
              : 'नमस्ते! मैं शेख जाकिर हूँ। मैं आधुनिक AI तकनीक की मदद से वेबसाइट डेवलपमेंट, यूट्यूब स्क्रिप्ट राइटिंग, हाई-CTR थंबनेल डिज़ाइन और वीडियो क्रिएशन का काम करता हूँ।'}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {en
              ? 'My goal is to help creators and growing businesses get international-quality websites and content in simple, easy-to-understand language.'
              : 'मेरा मकसद है कि हिंदी भाषी क्रिएटर्स और छोटे-बड़े बिज़नेस को बिना उलझे, बिल्कुल आसान भाषा में इंटरनेशनल लेवल की वेबसाइट और कंटेंट मिल सके।'}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Code2, label: en ? 'Web Development' : 'वेबसाइट डेवलपमेंट' },
              { icon: PenTool, label: en ? 'Script Writing' : 'स्क्रिप्ट राइटिंग' },
              { icon: Clapperboard, label: en ? 'Video & Thumbnails' : 'वीडियो व थंबनेल' },
              { icon: Bot, label: en ? 'AI Prompts/Agents' : 'AI प्रॉम्प्ट्स/एजेंट्स' },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="card-dark p-3.5 text-center">
                  <Icon className="mx-auto h-5 w-5 text-brand-gold" />
                  <div className="mt-2 text-xs font-bold text-white">{s.label}</div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl('नमस्ते जाकिर भाई! आपसे अपने प्रोजेक्ट पर बात करनी है।')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              {en ? 'Chat on WhatsApp' : 'व्हाट्सएप पर जुड़ें'}
            </a>
            <Link href="/book-project" className="btn-gold">
              {en ? 'Book Project' : 'प्रोजेक्ट बुक करें'}
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-extrabold text-white">
          {en ? 'How We Work' : 'हम कैसे काम करते हैं?'}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((st) => (
            <div key={st.num} className="card-dark p-5">
              <div className="text-2xl font-extrabold text-brand-gold">{st.num}</div>
              <h3 className="mt-2 text-base font-bold text-white">{st.title}</h3>
              <p className="mt-1.5 text-sm text-brand-muted">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="card-dark mt-12 flex flex-wrap items-center gap-4 border-emerald-500/30 bg-emerald-500/5 p-6 text-sm text-emerald-100">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
        <span>
          {en ? 'Call or WhatsApp directly:' : 'आप सीधे कॉल या व्हाट्सएप कर सकते हैं:'}{' '}
          <strong className="text-white">{BRAND_CONFIG.phoneDisplay}</strong> | {en ? 'Email:' : 'ईमेल:'}{' '}
          <strong className="text-white">{BRAND_CONFIG.email}</strong>
        </span>
      </div>
    </div>
  );
}
