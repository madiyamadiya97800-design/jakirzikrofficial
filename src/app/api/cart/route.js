import { NextResponse } from 'next/server';
import { validateIndianPhone } from '@/lib/format';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(request) {
  try {
    const body = await request.json();
    const { customerName = '', phone = '', email = '', items = [], totalAmount = 0 } = body;

    if (!String(customerName).trim()) {
      return NextResponse.json({ error: 'कृपया अपना नाम लिखें।' }, { status: 400 });
    }
    if (!validateIndianPhone(phone)) {
      return NextResponse.json({ error: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।' }, { status: 400 });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'आपका कार्ट खाली है।' }, { status: 400 });
    }

    const orderCode = `JZ-${Date.now().toString().slice(-6)}`;

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('package_orders').insert({
        order_code: orderCode,
        customer_name: String(customerName).trim(),
        phone: String(phone).trim(),
        email: String(email).trim(),
        items_json: items,
        total_amount: Number(totalAmount || 0),
        payment_status: 'demo',
      });
      if (error) {
        return NextResponse.json({ error: 'ऑर्डर सेव करने में दिक्कत आई।' }, { status: 500 });
      }
    }

    return NextResponse.json({
      ok: true,
      orderCode,
      demoMode: !isSupabaseConfigured,
      message: 'ऑर्डर रिक्वेस्ट सफलतापूर्वक मिल गई!',
    });
  } catch {
    return NextResponse.json({ error: 'अमान्य अनुरोध।' }, { status: 400 });
  }
}
