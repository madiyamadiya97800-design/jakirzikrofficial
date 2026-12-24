-- =====================================================================
-- zakirzikarofficial.com — Supabase PostgreSQL Schema & RLS Policies
-- तैयार किया गया: शेख जाकिर (जाकिर जीकर ऑफिशियल)
-- =====================================================================

-- Enable UUID extension if needed
create extension if not exists "pgcrypto";

-- 1. Portfolio Items Table (वेबसाइट, थंबनेल, स्क्रिप्ट, वीडियो)
create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null check (category in ('web-development', 'thumbnail-design', 'script-writing', 'video-creation')),
  style text not null default 'प्रीमियम',
  client_name text,
  result_metric text,
  preview_image_url text,
  accent_gradient text default 'from-amber-500/20 to-slate-900',
  excerpt_text text,
  video_url text,
  price_hint numeric default 0,
  is_featured boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now()
);

create index if not exists idx_portfolio_category on public.portfolio_items (category);
create index if not exists idx_portfolio_featured on public.portfolio_items (is_featured);

-- 2. Service Packages Table
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null check (category in ('web-development', 'thumbnail-design', 'script-writing', 'video-creation')),
  tier text not null check (tier in ('बेसिक', 'प्रो', 'प्रीमियम')),
  price_inr numeric not null,
  delivery_days integer not null default 3,
  summary text,
  features_json jsonb not null default '[]'::jsonb,
  is_popular boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now()
);

create index if not exists idx_services_category on public.services (category);

-- 3. Client Leads / Inquiries Table
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  city text,
  service_interest text,
  whatsapp_opt_in boolean default true,
  timeline text default 'तुरंत',
  estimated_budget text,
  message text,
  source_page text default '/',
  status text default 'new',
  created_at timestamptz default now()
);

create index if not exists idx_leads_created_at on public.leads (created_at desc);

-- 4. Package Cart Orders Table (Phase 1 Demo Order Requests)
create table if not exists public.package_orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  customer_name text not null,
  phone text not null,
  email text,
  items_json jsonb not null default '[]'::jsonb,
  total_amount numeric not null default 0,
  payment_status text default 'demo',
  created_at timestamptz default now()
);

-- 5. Client Testimonials Table
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  role_or_channel text,
  city text,
  quote text not null,
  rating integer default 5 check (rating between 1 and 5),
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 6. Content Items (YouTube videos, Reels, FAQs, etc.)
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  title text not null,
  body text,
  media_url text,
  meta_json jsonb default '{}'::jsonb,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- =====================================================================
-- Row-Level Security (RLS) Policies
-- Public READ only on public catalog tables.
-- Public INSERT only on leads & package_orders (NO public SELECT on PII).
-- =====================================================================

alter table public.portfolio_items enable row level security;
alter table public.services enable row level security;
alter table public.leads enable row level security;
alter table public.package_orders enable row level security;
alter table public.testimonials enable row level security;
alter table public.content_items enable row level security;

drop policy if exists "Public read portfolio" on public.portfolio_items;
create policy "Public read portfolio" on public.portfolio_items for select using (true);

drop policy if exists "Public read services" on public.services;
create policy "Public read services" on public.services for select using (true);

drop policy if exists "Public read testimonials" on public.testimonials;
create policy "Public read testimonials" on public.testimonials for select using (true);

drop policy if exists "Public read content_items" on public.content_items;
create policy "Public read content_items" on public.content_items for select using (true);

drop policy if exists "Public insert leads" on public.leads;
create policy "Public insert leads" on public.leads for insert with check (true);

drop policy if exists "Public insert package_orders" on public.package_orders;
create policy "Public insert package_orders" on public.package_orders for insert with check (true);
