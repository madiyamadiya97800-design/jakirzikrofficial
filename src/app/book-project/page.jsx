'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '@/lib/brandConfig';
import ProjectInquiryForm from '@/components/ProjectInquiryForm';
import { usePreferences } from '@/components/PreferencesContext';

function BookProjectContent() {
  const searchParams = useSearchParams();
  const initialBudget = searchParams.get('budget') || '';
  const { lang } = usePreferences();
  const en = lang === 'en';

  return (
    <div className="container-app py-12">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="badge-gold">{en ? 'Contact & Booking' : 'संपर्क और बुकिंग'}</span>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            {en ? 'Book Your Project' : 'अपना प्रोजेक्ट बुक करें'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {en
              ? 'Website, YouTube script, thumbnail, video, or custom AI agent — share your requirements and we will get back to you quickly.'
              : 'वेबसाइट, यूट्यूब स्क्रिप्ट, थंबनेल, वीडियो या कस्टम AI एजेंट—अपनी ज़रूरत लिखकर भेजें। हम जल्द ही आपसे संपर्क करेंगे।'}
          </p>

          <div className="mt-6 space-y-3">
            <a href={`tel:${BRAND_CONFIG.phoneRaw}`} className="card-dark-hover flex items-center gap-3 p-4 text-sm">
              <Phone className="h-5 w-5 text-brand-gold" />
              <div>
                <div className="text-xs text-slate-400">{en ? 'Phone / Call' : 'मोबाइल / कॉल'}</div>
                <div className="font-bold text-white">{BRAND_CONFIG.phoneDisplay}</div>
              </div>
            </a>

            <a href={`mailto:${BRAND_CONFIG.email}`} className="card-dark-hover flex items-center gap-3 p-4 text-sm">
              <Mail className="h-5 w-5 text-brand-gold" />
              <div>
                <div className="text-xs text-slate-400">{en ? 'Email' : 'ईमेल'}</div>
                <div className="break-all font-bold text-white">{BRAND_CONFIG.email}</div>
              </div>
            </a>

            <div className="card-dark flex items-center gap-3 p-4 text-sm">
              <MapPin className="h-5 w-5 text-brand-gold" />
              <div>
                <div className="text-xs text-slate-400">{en ? 'Location' : 'लोकेशन'}</div>
                <div className="font-bold text-white">
                  {en ? 'Khandwa, Madhya Pradesh (Online Pan-India)' : BRAND_CONFIG.location}
                </div>
              </div>
            </div>
          </div>

          <a
            href={getWhatsAppUrl('नमस्ते जाकिर भाई! मुझे नया प्रोजेक्ट शुरू करना है।')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-5 w-full"
          >
            <MessageCircle className="h-4 w-4" />
            {en ? 'Chat on WhatsApp Now' : 'तुरंत व्हाट्सएप पर बात करें'}
          </a>
        </div>

        <div className="lg:col-span-7">
          <div className="card-dark p-6 sm:p-8">
            <ProjectInquiryForm sourcePage="/book-project" initialBudget={initialBudget} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookProjectPage() {
  return (
    <Suspense fallback={<div className="container-app py-12 text-slate-300">Loading...</div>}>
      <BookProjectContent />
    </Suspense>
  );
}
