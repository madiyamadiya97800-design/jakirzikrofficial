'use client';

import React from 'react';
import { Bot, Check, QrCode, MessageCircle, Sparkles } from 'lucide-react';
import { getAiAgents } from '@/lib/i18nData';
import { formatINR } from '@/lib/format';
import { getWhatsAppUrl } from '@/lib/brandConfig';
import { useCart } from '@/components/CartContext';
import { usePreferences } from '@/components/PreferencesContext';

export default function AiAgentsPage() {
  const { openQrPayment } = useCart();
  const { lang } = usePreferences();
  const en = lang === 'en';
  const agents = getAiAgents(lang);

  return (
    <div className="container-app py-12">
      <div className="rounded-3xl border border-sky-500/35 bg-gradient-to-br from-sky-500/15 via-slate-900 to-slate-950 p-6 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
          <Bot className="h-3.5 w-3.5" /> {en ? 'Smart AI Agents Store' : 'स्मार्ट AI एजेंट्स स्टोर'}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          {en ? 'AI Agents That Speed Up Your Work' : 'आपके काम को तेज़ करने वाले AI एजेंट्स'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {en
            ? 'Video editing agent, Hindi YouTube script agent, thumbnail idea agent, and SEO agent — turn hours of work into minutes.'
            : 'वीडियो एडिटिंग एजेंट, हिंदी यूट्यूब स्क्रिप्ट एजेंट, थंबनेल आइडिया एजेंट और SEO एजेंट—जो आपका रोज़ का घंटों का काम मिनटों में आसान बना दें।'}
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {agents.map((agent) => (
          <div key={agent.id} className="card-dark-hover group flex flex-col overflow-hidden">
            <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
              <img
                src={agent.image}
                alt={agent.title}
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-slate-950/85 backdrop-blur">
                  <Bot className="h-4 w-4 text-brand-gold" />
                </div>
                <span className="rounded-full bg-brand-gold px-3 py-1 text-[11px] font-bold text-slate-950 shadow">
                  {agent.badge}
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="text-xs font-semibold text-sky-300">{agent.category}</div>
              <h2 className="mt-1 text-xl font-bold text-white">{agent.title}</h2>
              <p className="mt-2 text-sm text-slate-300">{agent.summary}</p>

              <ul className="mt-4 flex-1 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-200">
                {agent.capabilities.map((cap, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div>
                  <span className="block text-[11px] text-slate-400">{en ? 'Price' : 'कीमत'}</span>
                  <span className="text-2xl font-extrabold text-brand-gold">
                    {agent.isFree ? (en ? 'FREE' : 'फ्री') : formatINR(agent.priceInr)}
                  </span>
                </div>

                {agent.isFree ? (
                  <a
                    href={getWhatsAppUrl(`नमस्ते जाकिर भाई! मुझे फ्री "${agent.title}" चाहिए।`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp !text-xs"
                  >
                    <Sparkles className="h-4 w-4" />
                    {en ? 'Get Free on WhatsApp' : 'व्हाट्सएप पर फ्री लें'}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      openQrPayment({
                        title: agent.title,
                        priceInr: agent.priceInr,
                        typeLabel: en ? 'AI Agent' : 'AI एजेंट',
                      })
                    }
                    className="btn-gold !text-xs"
                  >
                    <QrCode className="h-4 w-4" />
                    {en ? 'Buy via QR' : 'QR से खरीदें'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card-dark mt-10 flex flex-col gap-4 border-brand-gold/40 bg-gradient-to-r from-amber-500/15 to-slate-950 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h3 className="text-xl font-bold text-white">
            {en ? 'Need a Custom AI Agent for Your Work?' : 'क्या आपको अपने काम के लिए कस्टम AI एजेंट चाहिए?'}
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            {en
              ? 'Tell us your workflow — we will build a tailored AI agent for your business or YouTube channel.'
              : 'अपना काम बताइए—हम आपके बिज़नेस या यूट्यूब चैनल के लिए खास AI एजेंट तैयार कर देंगे।'}
          </p>
        </div>
        <a
          href={getWhatsAppUrl('नमस्ते जाकिर भाई! मुझे अपने काम के लिए एक कस्टम AI एजेंट बनवाना है।')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp shrink-0"
        >
          <MessageCircle className="h-4 w-4" />
          {en ? 'Build Custom Agent' : 'कस्टम एजेंट बनवाएं'}
        </a>
      </div>
    </div>
  );
}
