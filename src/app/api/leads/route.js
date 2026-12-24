import { NextResponse } from 'next/server';
import { validateEmail, validateIndianPhone } from '@/lib/format';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name = '',
      phone = '',
      email = '',
      city = '',
      service = '',
      timeline = 'तुरंत',
      estimatedBudget = '',
      message = '',
      whatsappOptIn = true,
      sourcePage = '/',
    } = body;

    if (!String(name).trim()) {
      return NextResponse.json({ error: 'कृपया अपना नाम लिखें।' }, { status: 400 });
    }
    if (!validateIndianPhone(phone)) {
      return NextResponse.json({ error: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।' }, { status: 400 });
    }
    if (email && !validateEmail(email)) {
      return NextResponse.json({ error: 'कृपया सही ईमेल पता लिखें।' }, { status: 400 });
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('leads').insert({
        name: String(name).trim(),
        phone: String(phone).trim(),
        email: String(email).trim() || 'not-provided@example.com',
        city: String(city).trim(),
        service_interest: String(service).trim(),
        whatsapp_opt_in: Boolean(whatsappOptIn),
        timeline: String(timeline).trim(),
        estimated_budget: String(estimatedBudget).trim(),
        message: String(message).trim(),
        source_page: String(sourcePage).trim(),
      });
      if (error) {
        return NextResponse.json({ error: 'डेटाबेस में सेव करने में दिक्कत आई।' }, { status: 500 });
      }
      return NextResponse.json({ ok: true, demoMode: false, message: 'आपकी रिक्वेस्ट सेव हो गई!' });
    }

    return NextResponse.json({
      ok: true,
      demoMode: true,
      leadId: `DEMO-${Date.now().toString().slice(-6)}`,
      message: 'डेमो मोड: आपकी रिक्वेस्ट सफलतापूर्वक दर्ज हो गई!',
    });
  } catch {
    return NextResponse.json({ error: 'अमान्य अनुरोध।' }, { status: 400 });
  }
}
