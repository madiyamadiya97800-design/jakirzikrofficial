import { NextResponse } from 'next/server';
import { PORTFOLIO_ITEMS } from '@/lib/seedData';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || 'all';
  const q = (searchParams.get('q') || '').trim().toLowerCase();

  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase.from('portfolio_items').select('*').order('sort_order', { ascending: true });
      if (category !== 'all') query = query.eq('category', category);
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        const filtered = q
          ? data.filter(
              (i) =>
                i.title?.toLowerCase().includes(q) ||
                i.excerpt_text?.toLowerCase().includes(q)
            )
          : data;
        return NextResponse.json({ items: filtered, source: 'supabase' });
      }
    } catch {
      // Fallback to seed data
    }
  }

  let items = [...PORTFOLIO_ITEMS];
  if (category !== 'all') {
    items = items.filter((item) => item.category === category);
  }
  if (q) {
    items = items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ items, source: 'seed' });
}
