'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  Youtube,
  Instagram,
  MapPin,
  Sparkles,
  Bot,
  MessageCircle,
  Sun,
  Moon,
  Languages,
} from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '@/lib/brandConfig';
import { AI_AGENTS, AI_PROMPTS, PORTFOLIO_ITEMS, SERVICE_CATEGORIES } from '@/lib/seedData';
import { useCart } from './CartContext';
import { usePreferences } from './PreferencesContext';

export default function Header() {
  const pathname = usePathname();
  const { totalCount, setIsCartOpen } = useCart();
  const { lang, toggleLang, theme, toggleTheme, t } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const navLinks = useMemo(
    () => [
      { href: '/', label: t.navHome },
      { href: '/portfolio', label: t.navPortfolio },
      { href: '/services/web-development', label: t.navServices },
      { href: '/prompts', label: t.navPrompts },
      { href: '/ai-agents', label: t.navAgents },
      { href: '/calculators/project-budget', label: t.navCalculator },
      { href: '/youtube-hub', label: t.navYoutube },
      { href: '/about', label: t.navAbout },
    ],
    [t]
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const items = [
      ...SERVICE_CATEGORIES.map((c) => ({
        title: c.title,
        tag: lang === 'en' ? 'Service' : 'सेवा',
        href: `/services/${c.slug}`,
      })),
      ...PORTFOLIO_ITEMS.map((p) => ({
        title: p.title,
        tag: p.tag,
        href: `/portfolio/${p.slug}`,
      })),
      ...AI_PROMPTS.map((pr) => ({
        title: pr.title,
        tag: pr.isFree ? t.freeLabel : lang === 'en' ? 'Paid Prompt' : 'पेड प्रॉम्प्ट',
        href: '/prompts',
      })),
      ...AI_AGENTS.map((a) => ({
        title: a.title,
        tag: lang === 'en' ? 'AI Agent' : 'AI एजेंट',
        href: '/ai-agents',
      })),
    ];
    return items
      .filter((item) => item.title.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q))
      .slice(0, 7);
  }, [query, lang, t]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border/80 bg-brand-bg/92 backdrop-blur-md">
      {/* ऊपरी इकोसिस्टम पट्टी */}
      <div className="border-b border-slate-800/80 bg-slate-950/90 text-[11px] text-slate-300 sm:text-xs">
        <div className="container-app flex flex-wrap items-center justify-between gap-2 py-1.5">
          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-pink-500/15 px-2.5 py-0.5 font-semibold text-pink-300 hover:text-pink-200"
            >
              <Instagram className="h-3.5 w-3.5 text-pink-400" />
              <span>{BRAND_CONFIG.instagramName} ★</span>
            </a>
            <a
              href={BRAND_CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-brand-gold"
            >
              <Youtube className="h-3.5 w-3.5 text-rose-500" />
              <span>{BRAND_CONFIG.youtubeName}</span>
            </a>
          </div>
          <div className="hidden items-center gap-1.5 text-slate-400 sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-brand-gold" />
            <span>{BRAND_CONFIG.location}</span>
          </div>
        </div>
      </div>

      {/* मुख्य नेविगेशन बार */}
      <div className="container-app flex h-16 items-center justify-between gap-2">
        {/* ब्रांड लोगो + फोटो अवतार */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-brand-gold/80 shadow-gold">
            <img
              src={BRAND_CONFIG.logoImage}
              alt={BRAND_CONFIG.brandName}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold text-white sm:text-base">
              {lang === 'en' ? 'Shaikh Jakir' : BRAND_CONFIG.brandName}
            </div>
            <div className="text-[10px] font-medium text-brand-gold sm:text-[11px]">
              {BRAND_CONFIG.domain}
            </div>
          </div>
        </Link>

        {/* डेस्कटॉप मेनू */}
        <nav aria-label="मुख्य मेनू" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition xl:px-3 xl:text-sm ${
                  active
                    ? 'bg-brand-gold/15 text-brand-gold'
                    : 'text-slate-200 hover:bg-slate-800/80 hover:text-brand-gold'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* दाएँ एक्शन बटन: भाषा + थीम + सर्च + कार्ट */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* हिंदी / English भाषा बटन */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'hi' ? 'Switch to English' : 'हिंदी में बदलें'}
            title={lang === 'hi' ? 'Switch to English' : 'हिंदी में बदलें'}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-brand-border bg-brand-surface px-2.5 text-xs font-bold text-brand-gold transition hover:border-brand-gold sm:h-10 sm:px-3"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{lang === 'hi' ? 'EN' : 'हिंदी'}</span>
          </button>

          {/* लाइट / डार्क थीम बटन */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'लाइट थीम चालू करें' : 'डार्क थीम चालू करें'}
            title={theme === 'dark' ? 'लाइट थीम' : 'डार्क थीम'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-slate-200 transition hover:border-brand-gold hover:text-brand-gold sm:h-10 sm:w-10"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="वेबसाइट में खोजें"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-slate-200 transition hover:border-brand-gold hover:text-brand-gold sm:h-10 sm:w-10"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="पैकेज कार्ट खोलें"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-slate-200 transition hover:border-brand-gold hover:text-brand-gold sm:h-10 sm:w-10"
          >
            <ShoppingBag className="h-4 w-4" />
            {totalCount > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-gold px-1 text-[10px] font-extrabold text-slate-950">
                {totalCount}
              </span>
            ) : null}
          </button>

          <Link href="/book-project" className="btn-gold hidden !px-3.5 !py-2.5 !text-xs xl:inline-flex">
            {t.bookProject}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="मोबाइल मेनू खोलें"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* सर्च ओवरले */}
      {searchOpen ? (
        <div className="border-t border-slate-800 bg-slate-950/98 px-4 py-4">
          <div className="container-app max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="input-dark pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchOpen(false);
                }}
                aria-label="सर्च बंद करें"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {query.trim() ? (
              <div className="mt-3 space-y-1.5">
                {searchResults.length > 0 ? (
                  searchResults.map((res, idx) => (
                    <Link
                      key={`${res.href}-${idx}`}
                      href={res.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery('');
                      }}
                      className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2.5 text-sm text-white hover:border-brand-gold"
                    >
                      <span>{res.title}</span>
                      <span className="rounded-full bg-brand-gold/15 px-2.5 py-0.5 text-[11px] font-semibold text-brand-gold">
                        {res.tag}
                      </span>
                    </Link>
                  ))
                ) : (
                  <p className="py-2 text-sm text-slate-400">{t.noResults}</p>
                )}
              </div>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href="/prompts"
                  onClick={() => setSearchOpen(false)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 hover:border-brand-gold"
                >
                  <Sparkles className="h-3 w-3 text-brand-gold" /> {t.navPrompts}
                </Link>
                <Link
                  href="/ai-agents"
                  onClick={() => setSearchOpen(false)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 hover:border-brand-gold"
                >
                  <Bot className="h-3 w-3 text-emerald-400" /> {t.navAgents}
                </Link>
                <Link
                  href="/services/web-development"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 hover:border-brand-gold"
                >
                  {t.roleWebTitle}
                </Link>
                <Link
                  href="/services/script-writing"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 hover:border-brand-gold"
                >
                  {t.roleScriptTitle}
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* मोबाइल ड्रॉअर मेनू */}
      {mobileOpen ? (
        <div className="border-t border-slate-800 bg-slate-950 lg:hidden">
          <nav className="container-app flex flex-col gap-1 py-4">
            {navLinks.map((link) => {
              const active = link.href === '/' ? pathname === '/' : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                    active
                      ? 'bg-brand-gold/15 text-brand-gold'
                      : 'text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link
                href="/book-project"
                onClick={() => setMobileOpen(false)}
                className="btn-gold !text-xs"
              >
                {t.bookProject}
              </Link>
              <a
                href={getWhatsAppUrl('नमस्ते जाकिर भाई! मुझे अपने प्रोजेक्ट के बारे में बात करनी है।')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp !text-xs"
              >
                <MessageCircle className="h-4 w-4" />
                {t.waFloat}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
