'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { BRAND_CONFIG } from '@/lib/brandConfig';
import { usePreferences } from '@/components/PreferencesContext';

export default function PrivacyPolicyPage() {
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
          <ShieldCheck className="h-3.5 w-3.5" />
          {en ? 'Privacy Policy' : 'प्राइवेसी पॉलिसी'}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white">
          {en ? 'Privacy Policy' : 'गोपनीयता नीति (Privacy Policy)'}
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          {BRAND_CONFIG.domain} • {en ? 'Updated: 2026' : 'अपडेट: 2026'}
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-base font-bold text-white">
              {en ? '1. Information We Collect' : '1. हम कौन-सी जानकारी लेते हैं'}
            </h2>
            <p className="mt-1.5">
              {en
                ? 'When you fill out the project booking form or package cart, we collect your name, phone/WhatsApp number, email (optional), city, and project details solely to respond to your inquiry.'
                : 'जब आप प्रोजेक्ट बुकिंग फॉर्म या पैकेज कार्ट भरते हैं, तो हम आपका नाम, मोबाइल/व्हाट्सएप नंबर, ईमेल (वैकल्पिक), शहर और प्रोजेक्ट विवरण केवल आपसे संपर्क करने और काम पूरा करने के लिए लेते हैं।'}
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">
              {en ? '2. How We Use Your Data' : '2. जानकारी का उपयोग'}
            </h2>
            <p className="mt-1.5">
              {en
                ? 'We never sell, rent, or share your personal details with third-party marketers. Information is used strictly for project communication, quotes, and digital prompt/agent delivery.'
                : 'हम आपकी व्यक्तिगत जानकारी किसी भी बाहरी कंपनी को बेचते या शेयर नहीं करते। इसका उपयोग केवल प्रोजेक्ट बातचीत, कोटेशन और डिजिटल प्रॉम्प्ट/एजेंट डिलीवरी के लिए होता है।'}
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">
              {en ? '3. Payments & Verification' : '3. पेमेंट और वेरिफिकेशन'}
            </h2>
            <p className="mt-1.5">
              {en
                ? 'For paid AI prompts and agents, UPI QR payments are verified manually via WhatsApp before delivery. No card or banking PIN information is collected or stored on this website.'
                : 'पेड AI प्रॉम्प्ट्स और एजेंट्स के लिए UPI QR पेमेंट व्हाट्सएप पर वेरिफाई किया जाता है। इस वेबसाइट पर किसी भी कार्ड, पिन या बैंक पासवर्ड की जानकारी नहीं माँगी या सेव की जाती।'}
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">
              {en ? '4. Contact Us' : '4. संपर्क जानकारी'}
            </h2>
            <p className="mt-1.5">
              {en
                ? `If you have any questions about your data, contact us at ${BRAND_CONFIG.email} or WhatsApp ${BRAND_CONFIG.phoneDisplay}.`
                : `अपनी जानकारी से जुड़े किसी भी सवाल या हटाने के अनुरोध के लिए संपर्क करें: ${BRAND_CONFIG.email} या व्हाट्सएप ${BRAND_CONFIG.phoneDisplay}।`}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
