'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

const PreferencesContext = createContext(null);

export const UI_TEXT = {
  hi: {
    // Nav
    navHome: 'होम',
    navPortfolio: 'पोर्टफोलियो',
    navServices: 'सेवाएं',
    navPrompts: 'AI प्रॉम्प्ट्स',
    navAgents: 'AI एजेंट्स',
    navCalculator: 'बजट कैलकुलेटर',
    navYoutube: 'यूट्यूब हब',
    navAbout: 'मेरे बारे में',
    bookProject: 'प्रोजेक्ट बुक करें',
    searchPlaceholder: 'खोजें: वेबसाइट, स्क्रिप्ट, थंबनेल, AI प्रॉम्प्ट, एजेंट...',
    noResults: 'कोई मिलता-जुलता परिणाम नहीं मिला।',
    // Hero
    heroBadge: 'AI से संचालित क्रिएटिव स्टूडियो',
    heroGreeting: 'मैं हूँ',
    heroName: 'शेख जाकिर',
    heroRole: 'वेबसाइट डेवलपर • स्क्रिप्ट राइटर • यूट्यूब क्रिएटर • AI डिज़ाइनर',
    heroDesc:
      'मैं AI और क्रिएटिविटी की मदद से प्रीमियम वेबसाइट्स, वायरल हिंदी यूट्यूब स्क्रिप्ट्स, हाई-CTR थंबनेल्स और स्मार्ट वीडियो / AI एजेंट्स तैयार करता हूँ—ताकि आपका चैनल और बिज़नेस तेज़ी से आगे बढ़े।',
    heroWhatsapp: 'व्हाट्सएप पर बात करें',
    heroPrompts: 'AI प्रॉम्प्ट लाइब्रेरी',
    stat1Label: 'क्रिएटर + डेवलपर सेवाएं',
    stat2Label: 'प्रॉम्प्ट्स और एजेंट्स',
    stat3Title: 'पैन इंडिया',
    stat3Label: 'ऑनलाइन तेज़ डिलीवरी',
    heroPanelTitle: 'देखते ही समझिए — मैं आपके लिए क्या बना सकता हूँ',
    // Role cards
    roleWebTitle: 'वेबसाइट डेवलपर',
    roleWebSub: 'Next.js • AI वेब सिस्टम',
    roleScriptTitle: 'स्क्रिप्ट राइटर',
    roleScriptSub: 'वायरल हिंदी यूट्यूब स्क्रिप्ट्स',
    roleYtTitle: 'यूट्यूब और थंबनेल',
    roleYtSub: 'वीडियो एडिटिंग • हाई-CTR',
    roleAiTitle: 'AI प्रॉम्प्ट्स व एजेंट्स',
    roleAiSub: 'फ्री और पेड डिजिटल टूल्स',
    // Sections
    servicesBadge: 'हमारी सेवाएं',
    servicesTitle: 'चारों क्रिएटिव सेवाएं, एक ही छत के नीचे',
    servicesSub: 'हमारा सबसे ज़्यादा फोकस वेबसाइट डेवलपमेंट और यूट्यूब स्क्रिप्ट राइटिंग पर है।',
    calcBtn: 'बजट कैलकुलेटर देखें',
    startsFrom: 'शुरुआती:',
    view: 'देखें →',
    promptsBadge: 'नया डिजिटल स्टोर',
    promptsTitle: 'AI प्रॉम्प्ट लाइब्रेरी (फ्री + पेड)',
    promptsSub: 'कुछ प्रॉम्प्ट्स बिल्कुल फ्री हैं। प्रीमियम प्रॉम्प्ट्स ₹50 से ₹500 में QR कोड से खरीदकर तुरंत पाएं।',
    allPromptsBtn: 'सभी प्रॉम्प्ट्स देखें',
    freeLabel: 'फ्री',
    copyFree: 'फ्री में कॉपी करें →',
    buyQr: 'QR से खरीदें →',
    portfolioBadge: 'मेरा काम',
    portfolioTitle: 'चुनिंदा पोर्टफोलियो प्रोजेक्ट्स',
    portfolioSub: 'वेबसाइट्स, स्क्रिप्ट्स, थंबनेल और वीडियो के डेमो नमूने देखें।',
    allPortfolioBtn: 'पूरा पोर्टफोलियो देखें →',
    details: 'डिटेल देखें →',
    agentsBadge: 'कस्टम AI एजेंट्स',
    agentsTitle: 'अपने काम को ऑटोमेट करने वाले AI एजेंट्स',
    agentsSub: 'वीडियो एडिटिंग एजेंट, हिंदी यूट्यूब स्क्रिप्ट एजेंट, थंबनेल आइडिया एजेंट और SEO एजेंट—एक बार सेटअप कीजिए और घंटों का समय बचाइए।',
    agentsBtn: 'AI एजेंट्स स्टोर देखें',
    calcTeaserBadge: 'स्मार्ट टूल',
    calcTeaserTitle: 'अपने प्रोजेक्ट का बजट 10 सेकंड में जानें',
    calcTeaserSub: 'चुनिए कि आपको वेबसाइट, स्क्रिप्ट, थंबनेल, वीडियो या AI एजेंट क्या चाहिए—और तुरंत अनुमानित खर्च (₹ में) पाइए।',
    calcOpenBtn: 'बजट कैलकुलेटर खोलें',
    bookBadge: 'काम शुरू करें',
    bookTitle: 'अपना प्रोजेक्ट आज ही बुक करें',
    bookSub: 'अपनी ज़रूरत लिखकर भेजें या सीधे व्हाट्सएप पर बात करें। हम आपको बिल्कुल आसान भाषा में सही प्लान और खर्च बताएंगे।',
    ytBadge: 'क्रिएटर कम्युनिटी',
    ytHubBtn: 'यूट्यूब हब देखें →',
    igBtn: 'इंस्टाग्राम पर जुड़ें',
    reviewsBadge: 'क्लाइंट रिव्यू',
    reviewsTitle: 'हमारे साथ काम करने वालों की राय',
    faqBadge: 'अक्सर पूछे जाने वाले सवाल',
    faqTitle: 'FAQ — आपके सवालों के जवाब',
    // Footer
    footerDesc: 'AI और क्रिएटिविटी के साथ प्रीमियम वेबसाइट्स, हाई-रिटेंशन यूट्यूब स्क्रिप्ट्स, आकर्षक थंबनेल और स्मार्ट वीडियो क्रिएशन सेवाएं।',
    footerContact: 'सीधा संपर्क करें',
    footerWhatsapp: 'व्हाट्सएप पर मैसेज करें',
    footerDemoNote: 'डेमो मोड — अभी सैंपल डेटा और डेमो QR कोड लगा है',
    footerRights: 'सर्वाधिकार सुरक्षित।',
    // Floating
    waFloat: 'व्हाट्सएप करें',
  },
  en: {
    // Nav
    navHome: 'Home',
    navPortfolio: 'Portfolio',
    navServices: 'Services',
    navPrompts: 'AI Prompts',
    navAgents: 'AI Agents',
    navCalculator: 'Budget Calc',
    navYoutube: 'YouTube Hub',
    navAbout: 'About',
    bookProject: 'Book Project',
    searchPlaceholder: 'Search: Website, Script, Thumbnail, AI Prompt, Agent...',
    noResults: 'No matching results found.',
    // Hero
    heroBadge: 'AI-Powered Creative Studio',
    heroGreeting: "Hi, I'm",
    heroName: 'Shaikh Jakir',
    heroRole: 'Web Developer • Script Writer • YouTube Creator • AI Designer',
    heroDesc:
      'I build premium websites, high-retention Hindi YouTube scripts, high-CTR thumbnails, and smart AI video / automation agents — helping your channel and business grow faster.',
    heroWhatsapp: 'Chat on WhatsApp',
    heroPrompts: 'AI Prompt Library',
    stat1Label: 'Creator + Dev Services',
    stat2Label: 'Prompts & AI Agents',
    stat3Title: 'Pan India',
    stat3Label: 'Fast Online Delivery',
    heroPanelTitle: 'See at a glance — What I can build for you',
    // Role cards
    roleWebTitle: 'Website Developer',
    roleWebSub: 'Next.js • AI Web Systems',
    roleScriptTitle: 'Script Writer',
    roleScriptSub: 'Viral YouTube Scripts',
    roleYtTitle: 'YouTube & Thumbnails',
    roleYtSub: 'Video Editing • High-CTR',
    roleAiTitle: 'AI Prompts & Agents',
    roleAiSub: 'Free & Paid Digital Tools',
    // Sections
    servicesBadge: 'Our Services',
    servicesTitle: 'Four Creative Services Under One Roof',
    servicesSub: 'Our strongest focus is on Website Development and YouTube Script Writing.',
    calcBtn: 'Open Budget Calculator',
    startsFrom: 'From:',
    view: 'View →',
    promptsBadge: 'New Digital Store',
    promptsTitle: 'AI Prompt Library (Free + Paid)',
    promptsSub: 'Some prompts are completely free. Unlock premium prompts (₹50–₹500) instantly via UPI QR code.',
    allPromptsBtn: 'View All Prompts',
    freeLabel: 'FREE',
    copyFree: 'Copy Free →',
    buyQr: 'Buy via QR →',
    portfolioBadge: 'Selected Work',
    portfolioTitle: 'Featured Portfolio Projects',
    portfolioSub: 'Explore demo samples of websites, scripts, thumbnails, and videos.',
    allPortfolioBtn: 'View Full Portfolio →',
    details: 'Details →',
    agentsBadge: 'Custom AI Agents',
    agentsTitle: 'AI Agents That Automate Your Work',
    agentsSub: 'Video editing agent, Hindi YouTube script agent, thumbnail idea agent, and SEO agent — save hours every week.',
    agentsBtn: 'Explore AI Agents Store',
    calcTeaserBadge: 'Smart Tool',
    calcTeaserTitle: 'Estimate Your Project Budget in 10 Seconds',
    calcTeaserSub: 'Pick websites, scripts, thumbnails, videos, or AI agents — get an instant INR estimate.',
    calcOpenBtn: 'Open Budget Calculator',
    bookBadge: 'Get Started',
    bookTitle: 'Book Your Project Today',
    bookSub: 'Share your requirements or chat directly on WhatsApp. We will guide you with a clear plan and pricing.',
    ytBadge: 'Creator Community',
    ytHubBtn: 'Visit YouTube Hub →',
    igBtn: 'Follow on Instagram',
    reviewsBadge: 'Client Reviews',
    reviewsTitle: 'What People Say About Our Work',
    faqBadge: 'FAQ',
    faqTitle: 'Frequently Asked Questions',
    // Footer
    footerDesc: 'Premium websites, high-retention YouTube scripts, eye-catching thumbnails, and smart AI video creation powered by modern technology.',
    footerContact: 'Direct Contact',
    footerWhatsapp: 'Message on WhatsApp',
    footerDemoNote: 'Demo Mode — Sample data and demo QR code active',
    footerRights: 'All rights reserved.',
    // Floating
    waFloat: 'WhatsApp',
  },
};

export function PreferencesProvider({ children }) {
  const [lang, setLang] = useState('hi');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('jakir_lang_v1');
      const savedTheme = localStorage.getItem('jakir_theme_v1');
      if (savedLang === 'en' || savedLang === 'hi') setLang(savedLang);
      if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    try {
      localStorage.setItem('jakir_theme_v1', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem('jakir_lang_v1', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const t = UI_TEXT[lang] || UI_TEXT.hi;

  return (
    <PreferencesContext.Provider value={{ lang, setLang, toggleLang, theme, setTheme, toggleTheme, t }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider');
  return ctx;
}
