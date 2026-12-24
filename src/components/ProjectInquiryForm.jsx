'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { validateEmail, validateIndianPhone } from '@/lib/format';
import { getWhatsAppUrl } from '@/lib/brandConfig';
import { usePreferences } from './PreferencesContext';

const SERVICE_OPTIONS_HI = [
  'वेबसाइट डेवलपमेंट',
  'यूट्यूब स्क्रिप्ट राइटिंग',
  'यूट्यूब थंबनेल डिज़ाइन',
  'AI वीडियो क्रिएशन व एडिटिंग',
  'कस्टम AI एजेंट / प्रॉम्प्ट',
  'ऑल-इन-वन क्रिएटर पैकेज',
];

const SERVICE_OPTIONS_EN = [
  'Website Development',
  'YouTube Script Writing',
  'YouTube Thumbnail Design',
  'AI Video Creation & Editing',
  'Custom AI Agent / Prompt',
  'All-in-One Creator Package',
];

export default function ProjectInquiryForm({
  sourcePage = '/',
  initialBudget = '',
  initialService = '',
  compact = false,
}) {
  const { lang } = usePreferences();
  const en = lang === 'en';
  const serviceOptions = en ? SERVICE_OPTIONS_EN : SERVICE_OPTIONS_HI;

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    service: initialService || serviceOptions[0],
    timeline: en ? 'Immediate' : 'तुरंत',
    estimatedBudget: initialBudget,
    message: '',
    whatsappOptIn: true,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = en ? 'Please enter your full name.' : 'कृपया अपना पूरा नाम लिखें।';
    if (!validateIndianPhone(form.phone))
      nextErrors.phone = en ? 'Please enter a valid 10-digit mobile number.' : 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।';
    if (form.email && !validateEmail(form.email))
      nextErrors.email = en ? 'Please enter a valid email address.' : 'कृपया सही ईमेल पता लिखें।';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, sourcePage }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors({ form: data.error || (en ? 'Error submitting form.' : 'फॉर्म भेजने में दिक्कत आई।') });
      } else {
        setSuccessData(data);
      }
    } catch {
      setErrors({ form: en ? 'Network error. Please message on WhatsApp.' : 'नेटवर्क समस्या आई। कृपया नीचे व्हाट्सएप बटन से जुड़ें।' });
    } finally {
      setSubmitting(false);
    }
  };

  if (successData) {
    const waText = `नमस्ते जाकिर भाई! मैंने अभी वेबसाइट पर प्रोजेक्ट बुकिंग फॉर्म भरा है।\nनाम: ${form.name}\nमोबाइल: ${form.phone}\nकाम: ${form.service}\nबजट: ${form.estimatedBudget || 'बातचीत पर'}\nटाइमलाइन: ${form.timeline}`;
    return (
      <div className="card-dark border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
        <h3 className="mt-3 text-xl font-bold text-white">
          {en ? `Thank you, ${form.name}!` : `धन्यवाद ${form.name} जी!`}
        </h3>
        <p className="mt-1.5 text-sm text-emerald-100">
          {en
            ? 'Your project request has been received. We will contact you soon.'
            : 'आपकी प्रोजेक्ट रिक्वेस्ट सफलतापूर्वक मिल गई है। हम जल्द ही आपसे संपर्क करेंगे।'}
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={getWhatsAppUrl(waText)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <MessageCircle className="h-4 w-4" />
            {en ? 'Chat on WhatsApp Now' : 'व्हाट्सएप पर तुरंत बात करें'}
          </a>
          <button type="button" onClick={() => setSuccessData(null)} className="btn-outline">
            {en ? 'Send Another Request' : 'नई रिक्वेस्ट भेजें'}
          </button>
        </div>
      </div>
    );
  }

  const timelines = en
    ? ['Immediate', 'Within 1 month', 'Just exploring']
    : ['तुरंत', '1 महीने के भीतर', 'सिर्फ जानकारी चाहिए'];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            {en ? 'Full Name *' : 'आपका पूरा नाम *'}
          </label>
          <input
            type="text"
            placeholder={en ? 'e.g., Rahul Verma' : 'जैसे: राहुल वर्मा'}
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="input-dark"
          />
          {errors.name ? <p className="mt-1 text-xs text-rose-400">{errors.name}</p> : null}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            {en ? 'Mobile / WhatsApp Number *' : 'मोबाइल / व्हाट्सएप नंबर *'}
          </label>
          <input
            type="tel"
            placeholder={en ? '10-digit mobile number' : '10 अंकों का नंबर'}
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="input-dark"
          />
          {errors.phone ? <p className="mt-1 text-xs text-rose-400">{errors.phone}</p> : null}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            {en ? 'Email (Optional)' : 'ईमेल (वैकल्पिक)'}
          </label>
          <input
            type="email"
            placeholder="yourname@gmail.com"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="input-dark"
          />
          {errors.email ? <p className="mt-1 text-xs text-rose-400">{errors.email}</p> : null}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            {en ? 'Your City' : 'आपका शहर'}
          </label>
          <input
            type="text"
            placeholder={en ? 'e.g., Khandwa, Indore, Bhopal' : 'जैसे: खंडवा, इंदौर, भोपाल'}
            value={form.city}
            onChange={(e) => handleChange('city', e.target.value)}
            className="input-dark"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            {en ? 'Select Service' : 'कौन-सी सेवा चाहिए?'}
          </label>
          <select
            value={form.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className="input-dark"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-slate-900">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            {en ? 'Estimated Budget (Optional)' : 'अनुमानित बजट (वैकल्पिक)'}
          </label>
          <input
            type="text"
            placeholder={en ? 'e.g., ₹5,000 – ₹15,000' : 'जैसे: ₹5,000 – ₹15,000'}
            value={form.estimatedBudget}
            onChange={(e) => handleChange('estimatedBudget', e.target.value)}
            className="input-dark"
          />
        </div>
      </div>

      <div>
        <span className="mb-1.5 block text-xs font-semibold text-slate-300">
          {en ? 'When do you want to start?' : 'काम कब शुरू करना है?'}
        </span>
        <div className="flex flex-wrap gap-2">
          {timelines.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleChange('timeline', opt)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                form.timeline === opt
                  ? 'border-brand-gold bg-brand-gold/15 text-brand-gold'
                  : 'border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-300">
          {en ? 'Tell us about your project' : 'अपने प्रोजेक्ट के बारे में बताएं'}
        </label>
        <textarea
          rows={3}
          placeholder={
            en
              ? 'e.g., I need 5 YouTube scripts and 1 business website...'
              : 'जैसे: मुझे अपने यूट्यूब चैनल के लिए 5 स्क्रिप्ट्स और 1 वेबसाइट बनवानी है...'
          }
          value={form.message}
          onChange={(e) => handleChange('message', e.target.value)}
          className="input-dark resize-none"
        />
      </div>

      <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-300">
        <input
          type="checkbox"
          checked={form.whatsappOptIn}
          onChange={(e) => handleChange('whatsappOptIn', e.target.checked)}
          className="h-4 w-4 rounded border-slate-600 accent-amber-500"
        />
        {en ? 'Send project updates & quote on WhatsApp.' : 'मुझे व्हाट्सएप पर प्रोजेक्ट अपडेट और कोटेशन भेजा जाए।'}
      </label>

      {errors.form ? <p className="text-xs font-medium text-rose-400">{errors.form}</p> : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={submitting} className="btn-gold flex-1 disabled:opacity-60">
          <Send className="h-4 w-4" />
          {submitting ? (en ? 'Sending...' : 'भेजा जा रहा है...') : en ? 'Submit Project Request' : 'प्रोजेक्ट रिक्वेस्ट भेजें'}
        </button>
        <a
          href={getWhatsAppUrl(`नमस्ते जाकिर भाई! मुझे "${form.service}" के लिए काम करवाना है।`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp flex-1"
        >
          <MessageCircle className="h-4 w-4" />
          {en ? 'Chat on WhatsApp' : 'सीधे व्हाट्सएप करें'}
        </a>
      </div>
    </form>
  );
}
