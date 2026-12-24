'use client';

import React from 'react';
import Link from 'next/link';
import { Code2, PenTool, Youtube, Bot, ArrowUpRight } from 'lucide-react';
import { usePreferences } from './PreferencesContext';

export default function RoleVisualCards() {
  const { t } = usePreferences();

  const roleCards = [
    {
      href: '/services/web-development',
      title: t.roleWebTitle,
      subtitle: t.roleWebSub,
      image: '/images/web-development.jpg',
      border: 'border-amber-500/45',
      icon: Code2,
      iconColor: 'text-amber-400',
    },
    {
      href: '/services/script-writing',
      title: t.roleScriptTitle,
      subtitle: t.roleScriptSub,
      image: '/images/script-writing.png',
      border: 'border-emerald-500/45',
      icon: PenTool,
      iconColor: 'text-emerald-400',
    },
    {
      href: '/services/thumbnail-design',
      title: t.roleYtTitle,
      subtitle: t.roleYtSub,
      image: '/images/thumbnail-design.jpg',
      border: 'border-sky-500/45',
      icon: Youtube,
      iconColor: 'text-rose-400',
    },
    {
      href: '/prompts',
      title: t.roleAiTitle,
      subtitle: t.roleAiSub,
      image: '/images/ai-prompt-writing.png',
      border: 'border-cyan-500/45',
      icon: Bot,
      iconColor: 'text-sky-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {roleCards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.href}
            href={card.href}
            className={`group flex flex-col overflow-hidden rounded-2xl border ${card.border} bg-brand-surface transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card`}
          >
            {/* 1:1 पूरी इमेज बिना किसी कट या ओवरलैप के */}
            <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
              <img
                src={card.image}
                alt={card.title}
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            {/* नीचे साफ़ कैप्शन पट्टी (इमेज के ऊपर नहीं) */}
            <div className="flex items-center justify-between gap-2 border-t border-slate-800/80 px-3 py-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-950/90">
                  <Icon className={`h-3.5 w-3.5 ${card.iconColor}`} />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-xs font-bold text-white sm:text-sm">{card.title}</h3>
                  <p className="truncate text-[10px] text-brand-muted">{card.subtitle}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-gold transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
