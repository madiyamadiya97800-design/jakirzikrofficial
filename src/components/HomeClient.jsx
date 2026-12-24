'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  MessageCircle,
  Sparkles,
  Bot,
  Calculator,
  Code2,
  PenTool,
  Image as ImageIcon,
  Clapperboard,
  Youtube,
  Instagram,
  Star,
  CheckCircle2,
  Play,
  Lock,
} from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '@/lib/brandConfig';
import {
  getAiAgents,
  getAiPrompts,
  getFaqs,
  getPortfolioItems,
  getServiceCategories,
  getTestimonials,
  getYoutubeVideos,
} from '@/lib/i18nData';
import { formatINR } from '@/lib/format';
import RoleVisualCards from '@/components/RoleVisualCards';
import ProjectInquiryForm from '@/components/ProjectInquiryForm';
import FaqAccordion from '@/components/FaqAccordion';
import { usePreferences } from '@/components/PreferencesContext';

const ICON_MAP = {
  Code2,
  PenTool,
  Image: ImageIcon,
  Clapperboard,
};

export default function HomeClient() {
  const { t, lang } = usePreferences();
  const serviceCategories = getServiceCategories(lang);
  const featuredPortfolio = getPortfolioItems(lang).filter((p) => p.isFeatured).slice(0, 6);
  const featuredPrompts = getAiPrompts(lang).slice(0, 4);
  const aiAgents = getAiAgents(lang);
  const youtubeVideos = getYoutubeVideos(lang);
  const testimonials = getTestimonials(lang);
  const faqs = getFaqs(lang);

  return (
    <div>
      {/* 1. HERO HEADER BANNER */}
      <section className="bg-cinema-grid relative overflow-hidden border-b border-brand-border/80">
        <div className="container-app py-10 sm:py-14 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-gold">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.heroBadge}
                </span>
                <span className="inline-flex rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  {BRAND_CONFIG.brandEnglish}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4 sm:gap-5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-brand-gold via-amber-300 to-amber-500 opacity-75 blur-sm" />
                  <img
                    src={BRAND_CONFIG.logoImage}
                    alt={`${BRAND_CONFIG.brandName} — SJC Logo`}
                    className="relative h-24 w-24 rounded-full border-2 border-brand-gold object-cover shadow-gold sm:h-28 sm:w-28"
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {t.heroGreeting} <span className="text-brand-gold">{t.heroName}</span>
                  </h1>
                  <p className="mt-1 text-sm font-medium text-emerald-300 sm:text-base">
                    {t.heroRole}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.heroDesc}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl('नमस्ते जाकिर भाई! मैंने आपकी वेबसाइट zakirzikrofficial.com देखी और मुझे काम करवाना है।')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.heroWhatsapp}
                </a>
                <Link href="/book-project" className="btn-gold">
                  {t.bookProject}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/prompts" className="btn-outline">
                  <Sparkles className="h-4 w-4 text-brand-gold" />
                  {t.heroPrompts}
                </Link>
              </div>

              <div className="mt-7 grid max-w-lg grid-cols-3 gap-3 border-t border-slate-800/80 pt-5">
                <div>
                  <div className="text-lg font-extrabold text-brand-gold sm:text-xl">4-in-1</div>
                  <div className="text-[11px] text-slate-400">{t.stat1Label}</div>
                </div>
                <div>
                  <div className="text-lg font-extrabold text-emerald-400 sm:text-xl">AI Ready</div>
                  <div className="text-[11px] text-slate-400">{t.stat2Label}</div>
                </div>
                <div>
                  <div className="text-lg font-extrabold text-white sm:text-xl">{t.stat3Title}</div>
                  <div className="text-[11px] text-slate-400">{t.stat3Label}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-800 bg-slate-950/65 p-4 shadow-2xl backdrop-blur sm:p-5">
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-white sm:text-sm">
                    {t.heroPanelTitle}
                  </span>
                  <span className="text-[11px] font-semibold text-brand-gold">{BRAND_CONFIG.domain}</span>
                </div>
                <RoleVisualCards />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES */}
      <section className="container-app py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="badge-gold">{t.servicesBadge}</span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              {t.servicesTitle}
            </h2>
            <p className="mt-1.5 text-sm text-brand-muted">{t.servicesSub}</p>
          </div>
          <Link href="/calculators/project-budget" className="btn-outline !py-2.5 !text-xs">
            <Calculator className="h-4 w-4 text-brand-gold" />
            {t.calcBtn}
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCategories.map((cat) => {
            const Icon = ICON_MAP[cat.iconName] || Code2;
            return (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border ${cat.borderColor} bg-brand-surface transition hover:-translate-y-1 hover:shadow-card`}
              >
                <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute right-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow ${
                      cat.isPrimary
                        ? 'bg-brand-gold text-slate-950'
                        : 'border border-white/20 bg-slate-950/85 text-white'
                    }`}
                  >
                    {cat.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-950/85">
                    <Icon className="h-4 w-4 text-brand-gold" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-brand-muted">{cat.subtitle}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs">
                    <span className="text-slate-300">
                      {t.startsFrom}{' '}
                      <strong className="text-brand-gold">{formatINR(cat.startingPrice)}</strong>
                    </span>
                    <span className="font-bold text-brand-gold transition group-hover:translate-x-0.5">
                      {t.view}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. AI PROMPTS TEASER */}
      <section className="border-y border-brand-border/80 bg-slate-950/60 py-16">
        <div className="container-app">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="badge-gold">
                <Sparkles className="h-3.5 w-3.5" />
                {t.promptsBadge}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                {t.promptsTitle}
              </h2>
              <p className="mt-1.5 text-sm text-brand-muted">{t.promptsSub}</p>
            </div>
            <Link href="/prompts" className="btn-gold !py-2.5 !text-xs">
              {t.allPromptsBtn}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPrompts.map((prm) => (
              <Link
                key={prm.id}
                href="/prompts"
                className="card-dark-hover flex flex-col overflow-hidden"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
                  <img
                    src={prm.image}
                    alt={prm.title}
                    className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute right-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow ${
                      prm.isFree
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-brand-gold text-slate-950'
                    }`}
                  >
                    {prm.isFree ? t.freeLabel : formatINR(prm.priceInr)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[11px] font-semibold text-brand-gold">{prm.category}</span>
                  <h3 className="mt-1 text-sm font-bold text-white">{prm.title}</h3>
                  <p className="mt-1.5 flex-1 text-xs text-brand-muted">{prm.description}</p>
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                    {prm.isFree ? (
                      <>
                        <Sparkles className="h-3.5 w-3.5" /> {t.copyFree}
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5 text-brand-gold" />
                        <span className="text-brand-gold">{t.buyQr}</span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO */}
      <section className="container-app py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="badge-gold">{t.portfolioBadge}</span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              {t.portfolioTitle}
            </h2>
            <p className="mt-1.5 text-sm text-brand-muted">{t.portfolioSub}</p>
          </div>
          <Link href="/portfolio" className="btn-outline !py-2.5 !text-xs">
            {t.allPortfolioBtn}
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPortfolio.map((item) => (
            <Link
              key={item.id}
              href={`/portfolio/${item.slug}`}
              className="card-dark-hover group flex flex-col overflow-hidden"
            >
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
                  <span className="rounded-full bg-brand-gold px-2.5 py-0.5 text-[10px] font-bold text-slate-950 shadow">
                    {item.resultMetric}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold text-white transition group-hover:text-brand-gold">
                  {item.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-brand-muted">{item.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">
                    {t.startsFrom} {formatINR(item.priceHint)}
                  </span>
                  <span className="text-brand-gold">{t.details}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. AI AGENTS + CALCULATOR TEASER */}
      <section className="container-app pb-16">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="card-dark border-sky-500/35 bg-gradient-to-br from-sky-500/15 via-slate-900 to-slate-950 p-6 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
              <Bot className="h-3.5 w-3.5" /> {t.agentsBadge}
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-white">{t.agentsTitle}</h3>
            <p className="mt-2 text-sm text-slate-300">{t.agentsSub}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {aiAgents.slice(0, 4).map((agt) => (
                <div
                  key={agt.id}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-semibold text-white">{agt.title}</span>
                  <span className="font-bold text-brand-gold">
                    {agt.isFree ? t.freeLabel : formatINR(agt.priceInr)}
                  </span>
                </div>
              ))}
            </div>
            <Link href="/ai-agents" className="btn-gold mt-5 !text-xs">
              {t.agentsBtn}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="card-dark flex flex-col justify-between border-brand-gold/45 bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-950 p-6 lg:col-span-5">
            <div>
              <span className="badge-gold">
                <Calculator className="h-3.5 w-3.5" /> {t.calcTeaserBadge}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-white">{t.calcTeaserTitle}</h3>
              <p className="mt-2 text-sm text-slate-300">{t.calcTeaserSub}</p>
            </div>
            <Link href="/calculators/project-budget" className="btn-gold mt-6 w-full">
              {t.calcOpenBtn}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. INLINE BOOKING FORM */}
      <section id="book-project" className="border-y border-brand-border/80 bg-slate-950/70 py-16">
        <div className="container-app grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="badge-gold">{t.bookBadge}</span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">{t.bookTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{t.bookSub}</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {(lang === 'en'
                ? [
                    'Clear, friendly communication (Hindi & English)',
                    'On-time delivery guaranteed',
                    'Fast response on WhatsApp (7747897252)',
                    'Modern AI-powered quality work',
                  ]
                : [
                    'सीधी और साफ बातचीत (हिंदी / हिंग्लिश में)',
                    'सही समय पर डिलीवरी की गारंटी',
                    'व्हाट्सएप (7747897252) पर तुरंत रिस्पॉन्स',
                    'AI से तेज़ और आधुनिक क्वालिटी का काम',
                  ]
              ).map((line, idx) => (
                <li key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-dark p-6 lg:col-span-7">
            <ProjectInquiryForm sourcePage="/" compact />
          </div>
        </div>
      </section>

      {/* 7. YOUTUBE & INSTAGRAM HUB */}
      <section className="container-app py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
              <Youtube className="h-3.5 w-3.5" /> {t.ytBadge}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              {BRAND_CONFIG.youtubeName} & {BRAND_CONFIG.instagramName}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/youtube-hub" className="btn-outline !py-2 !text-xs">
              {t.ytHubBtn}
            </Link>
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !py-2 !text-xs"
            >
              <Instagram className="h-4 w-4 text-pink-400" />
              {t.igBtn}
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {youtubeVideos.map((vid) => (
            <div key={vid.id} className="card-dark overflow-hidden">
              <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
                <img
                  src={vid.image}
                  alt={vid.title}
                  className="h-full w-full object-contain"
                />
                <span className="absolute right-2.5 top-2.5 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold text-amber-300 backdrop-blur">
                  {lang === 'en' ? 'Coming Soon' : 'जल्द आ रहा है'}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold text-white">{vid.title}</h3>
                <p className="mt-1 text-xs text-slate-400">
                  {lang === 'en' ? 'Video coming soon' : 'वीडियो जल्द अपलोड होगा'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS & FAQ */}
      <section className="container-app pb-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="badge-gold">{t.reviewsBadge}</span>
            <h2 className="mt-2 text-2xl font-extrabold text-white">{t.reviewsTitle}</h2>
            <div className="mt-5 space-y-4">
              {testimonials.map((tst) => (
                <div key={tst.id} className="card-dark p-5">
                  <div className="flex items-center gap-1 text-brand-gold">
                    {Array.from({ length: tst.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-brand-gold" />
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm text-slate-200">“{tst.quote}”</p>
                  <div className="mt-3 text-xs text-slate-400">
                    <strong className="text-white">{tst.name}</strong> • {tst.role} ({tst.city})
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="badge-gold">{t.faqBadge}</span>
            <h2 className="mt-2 text-2xl font-extrabold text-white">{t.faqTitle}</h2>
            <div className="mt-5">
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
