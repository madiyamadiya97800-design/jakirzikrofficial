import {
  AI_AGENTS,
  AI_PROMPTS,
  FAQS,
  INSTAGRAM_REELS,
  PORTFOLIO_ITEMS,
  SERVICE_CATEGORIES,
  SERVICES,
  TESTIMONIALS,
  YOUTUBE_VIDEOS,
} from './seedData';

const SERVICE_CATEGORIES_EN = {
  'web-development': {
    title: 'Website Development',
    shortTitle: 'Websites',
    subtitle: 'Fast, modern, mobile-friendly Next.js business & portfolio websites',
    badge: 'Top Focus ★',
  },
  'script-writing': {
    title: 'YouTube Script Writing',
    shortTitle: 'Scripts',
    subtitle: 'AI research + strong hooks for high-retention YouTube & Reels scripts',
    badge: 'Top Focus ★',
  },
  'thumbnail-design': {
    title: 'YouTube Thumbnail Design',
    shortTitle: 'Thumbnails',
    subtitle: 'AI + graphic thumbnails engineered for high CTR and instant clicks',
    badge: 'High Demand',
  },
  'video-creation': {
    title: 'AI Video Creation & Editing',
    shortTitle: 'Videos',
    subtitle: 'Smart editing for long YouTube videos, Shorts, and Instagram Reels',
    badge: 'Creator Special',
  },
};

const PORTFOLIO_EN = {
  'khandwa-business-nextjs-site': {
    title: 'Modern Business Lead Website (Demo)',
    style: 'Dark Premium',
    clientName: 'Local Business Demo',
    resultMetric: '98/100 Speed Score',
    tag: 'Website',
    excerpt: 'Fast business website with dark theme, direct WhatsApp chat, and instant quote form.',
    details: 'Built with Next.js and Tailwind CSS so customers can explore services, pricing, and message on WhatsApp within 2 clicks.',
  },
  'creator-portfolio-prompt-store': {
    title: 'Creator Portfolio + Prompt Store',
    style: 'All-in-One',
    clientName: 'Jakir Zikr Official',
    resultMetric: '5+ Interactive Tools',
    tag: 'Website',
    excerpt: 'Personal brand website featuring budget calculator, AI prompt library, QR payments, and YouTube hub.',
    details: 'Designed to manage client leads, digital prompt sales, and YouTube audience growth from one unified platform.',
  },
  'ai-tech-documentary-script': {
    title: 'AI Revolution 2026 — Documentary Script',
    style: 'High Retention',
    clientName: 'YouTube Tech Channel (Demo)',
    resultMetric: '68% Est. Retention',
    tag: 'Script',
    excerpt: '“Imagine waking up tomorrow and a smart AI handles half your job…” — 10-minute script with strong hook.',
    details: 'Structured with a curiosity-driven first 25-second hook, fast facts in the middle, and a compelling CTA at the end.',
  },
  'motivational-hindi-youtube-script': {
    title: '5 Life-Changing Habits (Script)',
    style: 'Storytelling',
    clientName: 'Motivational Creator (Demo)',
    resultMetric: '1200+ Words Researched',
    tag: 'Script',
    excerpt: 'Heartfelt, easy-to-speak 7-minute motivational YouTube script with B-Roll cues.',
    details: 'Short natural sentences and relatable examples designed for effortless voiceover delivery.',
  },
  'mystery-documentary-thumbnail': {
    title: 'Mystery Story — High-CTR Thumbnail',
    style: 'Cinematic AI',
    clientName: 'History Channel (Demo)',
    resultMetric: '11.4% CTR Demo',
    tag: 'Thumbnail',
    excerpt: 'Deep blue-gold contrast, bold 3-word headline, and dramatic lighting built for clicks.',
    details: 'Designed to remain crystal clear and readable even on small mobile screens.',
  },
  'ai-money-making-thumbnail': {
    title: 'Earn With AI — Tech Thumbnail',
    style: 'Bold Gold',
    clientName: 'Online Earning Channel (Demo)',
    resultMetric: '10.2% CTR Demo',
    tag: 'Thumbnail',
    excerpt: 'Glowing gold accents, sharp facial expression, and simple visual storytelling.',
    details: 'High-contrast minimal text layout that stands out immediately on crowded YouTube feeds.',
  },
  'ai-explainer-reel-edit': {
    title: 'AI Tools Explainer — Viral Short',
    style: 'Fast Pace',
    clientName: 'Jakir Khandwa (Demo)',
    resultMetric: '45 Sec • 4K Captions',
    tag: 'Video',
    excerpt: 'Snappy cuts, glowing captions, and punchy SFX crafted for Reels and YouTube Shorts.',
    details: 'Visual movement every 2–3 seconds keeps viewers hooked right until the final frame.',
  },
  'coaching-institute-landing-page': {
    title: 'Coaching & Education Landing Page',
    style: 'Clean Modern',
    clientName: 'Education Demo',
    resultMetric: '3× Faster Loading',
    tag: 'Website',
    excerpt: 'Course overview, student testimonials, and online admission enquiry form.',
    details: 'Simple layout for students and parents with direct WhatsApp course enquiry support.',
  },
  'hindi-tech-news-script-bundle': {
    title: 'Weekly Tech News Script Bundle',
    style: 'News Style',
    clientName: 'Tech Updates Channel (Demo)',
    resultMetric: '4 Scripts Pack',
    tag: 'Script',
    excerpt: 'Fresh tech & AI news explained in fun, easy-to-follow spoken format.',
    details: 'Includes 3 clickable title suggestions and SEO description keywords for each script.',
  },
  'vlog-cinematic-thumbnail-pack': {
    title: 'Vlog & Travel Thumbnail Series',
    style: 'Vibrant',
    clientName: 'Travel Creator (Demo)',
    resultMetric: '5 Thumbnail Set',
    tag: 'Thumbnail',
    excerpt: 'Vibrant sky replacement, crisp subject cutouts, and cinematic color grading.',
    details: 'Consistent visual branding across 5 thumbnails to build instant channel recognition.',
  },
  'youtube-long-video-edit-demo': {
    title: 'AI Storytelling Long Video Edit',
    style: 'Cinematic',
    clientName: 'Documentary Demo',
    resultMetric: '10 Min • HD',
    tag: 'Video',
    excerpt: 'AI-generated visuals, smooth transitions, and emotional background score.',
    details: 'Chapter cards, text highlights, and subtle motion zooms sustain retention on longer videos.',
  },
  'product-promo-ai-video': {
    title: 'Business Promo AI Video Ad',
    style: 'Commercial',
    clientName: 'E-commerce Demo',
    resultMetric: '30 Sec Ad',
    tag: 'Video',
    excerpt: 'High-impact AI visuals and crisp call-to-action built for social ads.',
    details: 'Ready for Instagram Reels, YouTube Shorts, and WhatsApp Status campaigns.',
  },
};

const PROMPTS_EN = {
  'prm-1': {
    title: 'YouTube High-CTR Tech Thumbnail Prompt',
    category: 'Thumbnail Image',
    previewLabel: 'Cinematic Tech Thumbnail Style',
    description: 'Create dramatic dark-gold lighting and sharp studio backgrounds for high-CTR thumbnails.',
  },
  'prm-2': {
    title: 'Viral YouTube Script Hook Writer (Hindi)',
    category: 'Script Writing',
    previewLabel: '30-Second Viral Hooks',
    description: 'Generate 5 scroll-stopping high-retention hooks for any YouTube topic.',
  },
  'prm-3': {
    title: 'Modern Portfolio Website Hero Prompt',
    category: 'Website UI',
    previewLabel: 'Dark + Gold UI Hero',
    description: 'Build a clean, premium dark-gold hero section for any creator or freelancer website.',
  },
  'prm-4': {
    title: 'AI Scene Prompt for Reels / Shorts',
    category: 'Video Visual',
    previewLabel: '9:16 Vertical AI Scene',
    description: 'Generate moody, inspiring 9:16 vertical scenes for storytelling Shorts & Reels.',
  },
  'prm-5': {
    title: 'Master YouTube Documentary Script System',
    category: 'Script Writing',
    previewLabel: 'Full 10-Min Script Formula',
    description: 'Get research, hook, storytelling, B-Roll cues, and outro from one master prompt.',
    features: ['5-step script framework', 'Auto B-Roll & music cues', 'Copy-paste ready file'],
  },
  'prm-6': {
    title: '10 Viral AI Thumbnail Prompt Bundle',
    category: 'Thumbnail Image',
    previewLabel: '10 High-CTR Templates',
    description: '10 tested thumbnail prompts across tech, motivation, earning, history, and vlogs.',
    features: ['10 niche styles', 'Lighting & camera specs', 'Simple usage guide'],
  },
  'prm-7': {
    title: 'Full-Stack Creator Website Master Prompt',
    category: 'Website UI',
    previewLabel: 'Production Website Blueprint',
    description: 'Complete master prompt to build a Next.js + Tailwind + Supabase website.',
    features: ['All pages & API structure', 'SEO + mobile-first rules', '₹0 deploy guide'],
  },
  'prm-8': {
    title: 'Pro AI Creator Mega Pack (50+ Prompts)',
    category: 'Video Visual',
    previewLabel: 'All-in-One Creator Pack',
    description: 'Scripts + thumbnails + AI video scenes + SEO titles + branding in one mega bundle.',
    features: ['50+ tested prompts', 'Minor future updates', 'WhatsApp support'],
  },
};

const AGENTS_EN = {
  'agt-1': {
    title: 'AI Video Editing Agent',
    badge: 'Most Popular',
    category: 'Video Automation',
    summary: 'Turns raw script/ideas into cut-points, caption timelines, B-Roll lists, and SFX plans instantly.',
    capabilities: [
      'Exact scene & B-Roll suggestions per script line',
      'Fast hook cutting plan for Reels & Shorts',
      'Caption & subtitle formatting',
      'Ready checklist for any editor',
    ],
  },
  'agt-2': {
    title: 'YouTube Script Writer Agent',
    badge: 'Creator Favorite',
    category: 'Content Writing',
    summary: 'Enter a topic and get research, 5 viral hooks, full script, titles, and SEO description.',
    capabilities: [
      'Natural, easy-to-speak Hindi/English scripts',
      'High-retention hooks & pattern interrupts',
      '3 title options + 5 SEO tags',
      'Supports 5–15 minute video scripts',
    ],
  },
  'agt-3': {
    title: 'Thumbnail Idea & Prompt Agent',
    badge: 'Free Trial',
    category: 'Graphic Design',
    summary: 'Paste your video title and instantly get 3 high-CTR thumbnail ideas, text lines, and image prompts.',
    capabilities: [
      '3 click-worthy thumbnail concepts',
      'Short punchy headline text ideas',
      'Direct AI image generation prompts',
    ],
  },
  'agt-4': {
    title: 'Website SEO & Content Agent',
    badge: 'New',
    category: 'Web Development',
    summary: 'Creates Google-ranking titles, meta descriptions, FAQs, and local keywords for websites.',
    capabilities: [
      'City & service targeted SEO keywords',
      'Hindi & English meta tags',
      'Conversion-focused CTAs & FAQs',
    ],
  },
};

const YOUTUBE_EN = {
  'yt-1': { title: 'How to Write a Viral YouTube Script in 10 Mins with AI?', views: 'Demo Video • 12:40', category: 'Script Writing' },
  'yt-2': { title: 'Complete AI Method for High-CTR YouTube Thumbnails', views: 'Demo Video • 09:15', category: 'Thumbnail Design' },
  'yt-3': { title: 'How to Build Your Own Premium Website? Full Guide', views: 'Demo Video • 15:20', category: 'Web Development' },
  'yt-4': { title: 'Save 70% Video Editing Time Using an AI Agent', views: 'Demo Video • 11:05', category: 'AI Agents' },
};

const REELS_EN = {
  'ig-1': { title: 'Jakir Khandwa — Reel #1', likes: 'Watch on Instagram' },
  'ig-2': { title: 'Jakir Khandwa — Reel #2', likes: 'Watch on Instagram' },
  'ig-3': { title: 'Jakir Khandwa — Reel #3', likes: 'Watch on Instagram' },
  'ig-4': { title: 'Jakir Khandwa — Reel #4', likes: 'Watch on Instagram' },
  'ig-5': { title: 'Jakir Khandwa — Reel #5', likes: 'Watch on Instagram' },
  'ig-6': { title: 'Jakir Khandwa — Reel #6', likes: 'Watch on Instagram' },
  'ig-7': { title: 'Jakir Khandwa — Reel #7', likes: 'Watch on Instagram' },
  'ig-8': { title: 'Jakir Khandwa — Reel #8', likes: 'Watch on Instagram' },
  'ig-9': { title: 'Jakir Khandwa — Reel #9', likes: 'Watch on Instagram' },
  'ig-10': { title: 'Jakir Khandwa — Reel #10', likes: 'Watch on Instagram' },
  'ig-11': { title: 'Jakir Khandwa — Funny Reel #11', likes: 'Watch on Instagram' },
  'ig-12': { title: 'Jakir Khandwa — Reel #12', likes: 'Watch on Instagram' },
};

const TESTIMONIALS_EN = {
  'tst-1': {
    name: 'Rahul Verma',
    role: 'YouTube Tech Creator',
    city: 'Indore',
    quote: "Jakir's scripts and thumbnails noticeably improved my channel watch-time. Clean work and always on time.",
  },
  'tst-2': {
    name: 'Amit Patidar',
    role: 'Business Owner',
    city: 'Khandwa',
    quote: 'My website loads super fast and looks great on mobile. Customers now reach me directly on WhatsApp.',
  },
  'tst-3': {
    name: 'Sonam Tiwari',
    role: 'Content Creator',
    city: 'Bhopal',
    quote: 'These AI prompts cut my daily workload in half. Getting clear guidance in simple language is the best part.',
  },
};

const FAQS_EN = [
  {
    q: 'How do I buy a paid AI prompt or agent and receive it?',
    a: 'Click "Buy via QR" on the Prompts or AI Agents page. Scan the UPI QR code shown, pay the amount, and send the screenshot on WhatsApp (7747897252) with one click. After verification, we send you the full prompt/agent right away.',
  },
  {
    q: 'Do you work online with clients across India?',
    a: 'Yes! From Khandwa (Madhya Pradesh), we serve creators, YouTubers, and businesses online all across India.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'A starter portfolio takes 5–7 days, a business site takes 8–10 days, and a full digital store/prompt library takes roughly 12–14 days.',
  },
  {
    q: 'Can I update my photo, phone number, and prices later?',
    a: 'Absolutely! Everything is managed cleanly inside brandConfig.js / seedData.js, and Supabase database support is ready whenever needed.',
  },
  {
    q: 'How do I get started?',
    a: 'Message us directly on WhatsApp, submit the project booking form, or estimate your budget using our Budget Calculator.',
  },
];

const SERVICES_EN = {
  'srv-web-basic': { name: 'Starter Portfolio Website', tier: 'Basic', summary: 'Clean, fast 1–3 page website for creators, freelancers & small businesses.', features: ['Mobile-friendly premium design', 'WhatsApp & call integration', 'Basic Google SEO setup', '1 month free support'] },
  'srv-web-pro': { name: 'Business + Lead Generation Website', tier: 'Pro', summary: 'Modern 5–7 page Next.js website built to generate real leads.', features: ['Custom dark/light theme', 'Contact & booking forms', 'Portfolio & service filters', 'Speed & SEO optimization', '2 months free support'] },
  'srv-web-premium': { name: 'Full Digital Brand + Prompt Store', tier: 'Premium', summary: 'Complete platform with calculator, prompt library, QR flow & database.', features: ['Supabase DB & API setup', 'Prompt library & cart drawer', 'Interactive budget calculator', 'Hindi & English toggle', '3 months priority support'] },
  'srv-scr-basic': { name: '1 High-Retention YouTube Script', tier: 'Basic', summary: 'Strong hook, storytelling, and CTA for a 5–8 minute video.', features: ['Powerful 30s opening hook', 'AI + human research', '1 free revision', 'Natural spoken language'] },
  'srv-scr-pro': { name: '4 YouTube Scripts Pack (Monthly)', tier: 'Pro', summary: 'Most popular pack for consistent YouTube creators.', features: ['4 full long-form scripts', '3 title & hook options each', 'B-Roll & edit cues included', 'SEO description ideas'] },
  'srv-scr-premium': { name: 'Documentary + 10 Reels Bundle', tier: 'Premium', summary: 'Deep-research documentaries plus short-form scripts for growing channels.', features: ['2 deep documentary scripts', '10 viral Shorts/Reels scripts', 'Voiceover & SFX notes', 'Priority delivery'] },
  'srv-thm-basic': { name: '1 High-CTR Thumbnail Design', tier: 'Basic', summary: 'Vibrant colors, bold clean text, and sharp HD export.', features: ['Full HD 1280×720 export', 'AI visual enhancement', '2 free revisions'] },
  'srv-thm-pro': { name: '5 YouTube Thumbnails Pack', tier: 'Pro', summary: 'Affordable pack with consistent branding for faster growth.', features: ['5 custom high-CTR thumbnails', 'Mobile preview checked', 'Color grading & retouching', 'Fast delivery'] },
  'srv-thm-premium': { name: '10 Thumbnails + Channel Banner', tier: 'Premium', summary: 'Full month of thumbnails plus a brand-new channel banner.', features: ['10 premium thumbnails', 'YouTube channel banner', 'Brand color guide', 'A/B test variations'] },
  'srv-vid-basic': { name: '1 Viral Reel / Short Edit', tier: 'Basic', summary: 'Dynamic captions, zoom cuts, and SFX for up to 60s.', features: ['Dynamic captions', 'Trending cuts & SFX', '1080p HD export'] },
  'srv-vid-pro': { name: 'Long YouTube Video Edit', tier: 'Pro', summary: 'AI visuals, motion graphics, and smooth story editing (up to 10 mins).', features: ['B-Roll & AI scenes', 'Sound design & BGM', 'Color correction', 'Retention-focused pacing'] },
  'srv-vid-premium': { name: 'Full AI Video Production Pack', tier: 'Premium', summary: 'Script + AI visuals + voiceover guide + edit + 1 thumbnail all in one.', features: ['Full script writing included', 'AI image & video clips', 'Pro editing & captions', '1 high-CTR thumbnail free'] },
};

export function getServiceCategories(lang) {
  if (lang !== 'en') return SERVICE_CATEGORIES;
  return SERVICE_CATEGORIES.map((c) => ({ ...c, ...(SERVICE_CATEGORIES_EN[c.slug] || {}) }));
}

export function getServices(lang) {
  if (lang !== 'en') return SERVICES;
  return SERVICES.map((s) => ({ ...s, ...(SERVICES_EN[s.id] || {}) }));
}

export function getPortfolioItems(lang) {
  if (lang !== 'en') return PORTFOLIO_ITEMS;
  return PORTFOLIO_ITEMS.map((p) => ({ ...p, ...(PORTFOLIO_EN[p.slug] || {}) }));
}

export function getAiPrompts(lang) {
  if (lang !== 'en') return AI_PROMPTS;
  return AI_PROMPTS.map((p) => ({ ...p, ...(PROMPTS_EN[p.id] || {}) }));
}

export function getAiAgents(lang) {
  if (lang !== 'en') return AI_AGENTS;
  return AI_AGENTS.map((a) => ({ ...a, ...(AGENTS_EN[a.id] || {}) }));
}

export function getYoutubeVideos(lang) {
  if (lang !== 'en') return YOUTUBE_VIDEOS;
  return YOUTUBE_VIDEOS.map((v) => ({ ...v, ...(YOUTUBE_EN[v.id] || {}) }));
}

export function getInstagramReels(lang) {
  if (lang !== 'en') return INSTAGRAM_REELS;
  return INSTAGRAM_REELS.map((r) => ({ ...r, ...(REELS_EN[r.id] || {}) }));
}

export function getTestimonials(lang) {
  if (lang !== 'en') return TESTIMONIALS;
  return TESTIMONIALS.map((t) => ({ ...t, ...(TESTIMONIALS_EN[t.id] || {}) }));
}

export function getFaqs(lang) {
  return lang === 'en' ? FAQS_EN : FAQS;
}
