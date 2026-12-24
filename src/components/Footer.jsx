'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Youtube, Instagram, ChevronDown, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '@/lib/brandConfig';
import { usePreferences } from './PreferencesContext';

export default function Footer() {
  const { lang, t } = usePreferences();
  const [openIdx, setOpenIdx] = useState(0);

  const footerGroups = [
    {
      title: lang === 'en' ? 'Services' : 'हमारी सेवाएं',
      links: [
        { label: lang === 'en' ? 'Website Development' : 'वेबसाइट डेवलपमेंट', href: '/services/web-development' },
        { label: lang === 'en' ? 'YouTube Script Writing' : 'यूट्यूब स्क्रिप्ट राइटिंग', href: '/services/script-writing' },
        { label: lang === 'en' ? 'Thumbnail Design' : 'यूट्यूब थंबनेल डिज़ाइन', href: '/services/thumbnail-design' },
        { label: lang === 'en' ? 'AI Video Creation' : 'AI वीडियो क्रिएशन', href: '/services/video-creation' },
      ],
    },
    {
      title: lang === 'en' ? 'AI Digital Store' : 'AI डिजिटल स्टोर',
      links: [
        { label: t.navPrompts, href: '/prompts' },
        { label: t.navAgents, href: '/ai-agents' },
        { label: t.navCalculator, href: '/calculators/project-budget' },
        { label: t.navPortfolio, href: '/portfolio' },
      ],
    },
    {
      title: lang === 'en' ? 'More Links' : 'अन्य लिंक',
      links: [
        { label: t.navYoutube, href: '/youtube-hub' },
        { label: t.navAbout, href: '/about' },
        { label: t.bookProject, href: '/book-project' },
        { label: lang === 'en' ? 'Privacy Policy' : 'प्राइवेसी पॉलिसी', href: '/privacy-policy' },
        { label: lang === 'en' ? 'Terms & Conditions' : 'नियम व शर्तें', href: '/terms' },
      ],
    },
  ];

  return (
    <footer className="mt-20 border-t border-brand-border bg-slate-950 text-slate-300">
      <div className="container-app py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* ब्रांड जानकारी */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_CONFIG.logoImage}
                alt={BRAND_CONFIG.brandName}
                className="h-12 w-12 rounded-full border-2 border-brand-gold/80 object-cover"
              />
              <div>
                <h3 className="text-lg font-extrabold text-white">
                  {lang === 'en' ? 'Shaikh Jakir' : BRAND_CONFIG.brandName}
                </h3>
                <p className="text-xs font-medium text-brand-gold">{BRAND_CONFIG.brandEnglish}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-brand-muted">{t.footerDesc}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={BRAND_CONFIG.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:border-rose-500/60"
              >
                <Youtube className="h-4 w-4 text-rose-500" />
                {BRAND_CONFIG.youtubeName}
              </a>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:border-pink-500/60"
              >
                <Instagram className="h-4 w-4 text-pink-400" />
                {BRAND_CONFIG.instagramName}
              </a>
            </div>
          </div>

          {/* लिंक कॉलम */}
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5">
            {footerGroups.map((group, idx) => (
              <div key={group.title} className="border-b border-slate-800/80 pb-3 sm:border-0 sm:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                  className="flex w-full items-center justify-between text-left text-sm font-bold text-white sm:cursor-default"
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition sm:hidden ${
                      openIdx === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <ul className={`mt-3 space-y-2 text-sm ${openIdx === idx ? 'block' : 'hidden sm:block'}`}>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-slate-400 transition hover:text-brand-gold">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* सीधा संपर्क */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white">{t.footerContact}</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brand-gold" />
                <a href={`tel:${BRAND_CONFIG.phoneRaw}`} className="hover:text-brand-gold">
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brand-gold" />
                <a href={`mailto:${BRAND_CONFIG.email}`} className="break-all hover:text-brand-gold">
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                <span>{BRAND_CONFIG.location}</span>
              </li>
            </ul>
            <a
              href={getWhatsAppUrl('नमस्ते जाकिर भाई! मैंने आपकी वेबसाइट देखी और काम के बारे में बात करनी है।')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-4 w-full !py-2.5 !text-xs"
            >
              <MessageCircle className="h-4 w-4" />
              {t.footerWhatsapp}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.domain} — {lang === 'en' ? 'Shaikh Jakir' : BRAND_CONFIG.brandName} ({BRAND_CONFIG.brandEnglish}). {t.footerRights}
          </p>
          <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-300">
            {t.footerDemoNote}
          </span>
        </div>
      </div>
    </footer>
  );
}
