# मास्टर टेक्निकल प्रॉम्प्ट — zakirzikarofficial.com (शेख जाकिर)

यह प्रॉम्प्ट **शेख जाकिर (`zakirzikarofficial.com`)** की वेबसाइट — यूट्यूब क्रिएटर, स्क्रिप्ट राइटर, यूट्यूब थंबनेल ग्राफिक डिज़ाइनर और वेबसाइट डेवलपर — के लिए अपडेट किया गया है।

```text
You are a Senior Full-Stack Web Architect and UI/UX Engineer. Build a complete, responsive, production-clean DEMO website for a multi-skilled Indian YouTube Creator, Script Writer, YouTube Thumbnail Graphic Designer, and Website Developer.

LANGUAGE REQUIREMENT (VERY IMPORTANT):
- All visible UI text, navigation, headings, buttons, forms, FAQ, and descriptions MUST be in clean, simple, natural Hindi (Devanagari script), using crisp modern Devanagari web fonts (Noto Sans Devanagari + Poppins).
- Code, filenames, routes, and database column names stay in English.

=== [BRAND_CONFIG] ===
BRAND_NAME = "शेख जाकिर | Zakir Zikar Official"
DOMAIN = "zakirzikarofficial.com"
BRAND_TAGLINE = "यूट्यूब वीडियो, दमदार स्क्रिप्ट, हाई-CTR थंबनेल और प्रीमियम वेबसाइट्स"
NICHE = "YouTube Content Creation, Script Writing, Thumbnail Graphic Design & Web Development"
YOUTUBE_CHANNEL = "जाकिर जीकर ऑफिशियल"
INSTAGRAM_HANDLE = "जाकिर खंडवा"
PRIMARY_COLOR = "#0B0F19"      (Deep Cinematic Dark)
SURFACE_COLOR = "#111827"      (Card Dark Surface)
ACCENT_COLOR = "#F59E0B"       (Premium Gold CTA & Highlights)
SECONDARY_ACCENT = "#22C55E"   (WhatsApp / Success Accent)
DEFAULT_LOCATIONS = "खंडवा, इंदौर, भोपाल, मुंबई, दिल्ली (ऑनलाइन सेवा — पूरे भारत में)"
CONTACT_PHONE = "+91-0000000000"       (Placeholder - replace with real number)
WHATSAPP_NUMBER = "910000000000"       (Placeholder - replace with real WhatsApp)
CONTACT_EMAIL = "contact@zakirzikarofficial.com"
====================================

1. CORE TECH STACK (LEAN — NO OVER-ENGINEERING)
- Framework: Next.js (latest App Router) using JavaScript (.jsx/.js) — clean, modular, beginner-friendly.
- Styling: Tailwind CSS with CSS custom properties in globals.css for easy rebranding.
- Icons & Sliders: lucide-react and swiper (or embla-carousel-react).
- Fonts: Google Fonts — Noto Sans Devanagari + Poppins (proper line-height >= 1.6 for clean Hindi matras).
- Database & Storage: Supabase (PostgreSQL + Storage) via @supabase/supabase-js.
- IMPORTANT DEMO RESILIENCE: Include a rich local seed dataset (src/lib/seedData.js) as an automatic fallback when SUPABASE_URL / SUPABASE_ANON_KEY are not yet configured, so the website runs immediately on `npm run dev` and deploys smoothly on Vercel at ₹0 cost.
- Do NOT add unnecessary SaaS tools (no Meilisearch, no Clerk, no Sanity, no Prisma, no separate Python backend, no heavy map libraries).

2. INFORMATION ARCHITECTURE & ROUTES (SEO-FRIENDLY)
Create these working routes with Hindi SEO metadata (title, description, OpenGraph targeting keywords: "Zakir Zikar Official", "Web Developer in Khandwa", "YouTube Script Writer Hindi", "Thumbnail Designer Hindi"):
- `/` → Homepage (modular sections listed in #4)
- `/portfolio` → 24+ seeded portfolio items across 4 categories (वेबसाइट, थंबनेल, स्क्रिप्ट, वीडियो) with multi-facet filters (category, style, search text, featured/trending) + Load More.
- `/portfolio/[slug]` → Project detail page: large visual preview (or script excerpt card), client goal & result, Save/Favorite toggle (localStorage), Share link, "संबंधित काम", and CTA button ("ऐसा ही प्रोजेक्ट बनवाएं" with Add to Cart / WhatsApp).
- `/services/[category]` → Dedicated showcase for:
  * `web-development` (वेबसाइट डेवलपमेंट)
  * `script-writing` (यूट्यूब स्क्रिप्ट राइटिंग)
  * `thumbnail-design` (यूट्यूब थंबनेल डिज़ाइन)
  * `video-creation` (वीडियो क्रिएशन और एडिटिंग)
  Each with tiered badges: बेसिक / प्रो / प्रीमियम.
- `/calculators/project-budget` → 2-step interactive Project Budget Calculator in Hindi (exact math in #5).
- `/youtube-hub` → Dedicated hub showcasing "जाकिर जीकर ऑफिशियल" YouTube videos & "जाकिर खंडवा" Instagram Reels previews + channel stats & Subscribe/Follow CTAs.
- `/about` → शेख जाकिर की कहानी, अनुभव, काम करने का तरीका (4 steps) और टूल्स/स्किल्स.
- `/book-project` → Standalone lead-capture page reusing ProjectInquiryForm component.
- `/api/portfolio` (GET) → Filtered portfolio query (Supabase with seedData fallback).
- `/api/leads` (POST) → Server-side validated inquiry capture (saves to Supabase `leads` table; returns clean Hindi JSON confirmation in demo mode).
- `/api/cart` (POST) → Validates selected service package request and generates order ID (demo mode in Phase 1).

3. HEADER, NAVIGATION & GLOBAL UX
- Top slim Ecosystem Strip: यूट्यूब (`जाकिर जीकर ऑफिशियल`), इंस्टाग्राम (`जाकिर खंडवा`), लोकेशन (खंडवा, मध्य प्रदेश).
- Sticky Primary Utility Bar: Brand Logo ("शेख जाकिर"), Search bar (Hindi rotating placeholders + Search Overlay for services/portfolio), Portfolio link, Package Cart drawer trigger with live item badge (localStorage), and primary Gold CTA button "प्रोजेक्ट शुरू करें".
- Clean Navigation Menu (desktop + mobile drawer): होम, पोर्टफोलियो, सेवाएं (वेबसाइट, स्क्रिप्ट, थंबनेल, वीडियो), बजट कैलकुलेटर, यूट्यूब हब, मेरे बारे में.
- Persistent bottom-right floating WhatsApp quick-chat button (`wa.me/WHATSAPP_NUMBER`) + mobile sticky CTA pill.
- Multi-column Footer in Hindi (सेवाएं, पोर्टफोलियो, टूल्स, सोशल मीडिया, संपर्क जानकारी) collapsing into accordions on mobile (< 768px).

4. HOMEPAGE SECTIONS (TOP TO BOTTOM, MODULAR COMPONENTS)
1) Hero Section / Carousel (Cinematic dark background, bold Hindi headline "मैं शेख जाकिर — आपके आइडिया को वायरल वीडियो और प्रीमियम वेबसाइट में बदलता हूँ", primary CTA "मेरा काम देखें" + secondary CTA "व्हाट्सएप पर बात करें")
2) 4-Icon Quick Service Strip (वेबसाइट डेवलपमेंट, स्क्रिप्ट राइटिंग, थंबनेल डिज़ाइन, वीडियो क्रिएशन)
3) Featured Portfolio Gallery (Thumbnails, Websites, Scripts, Videos — linking to `/portfolio/[slug]`)
4) Inline "अपना प्रोजेक्ट बुक करें" Lead Form (नाम, ईमेल, मोबाइल नंबर, शहर, सेवा चुनें, व्हाट्सएप अपडेट ऑप्ट-इन, टाइमलाइन: तुरंत / 1 महीने के भीतर / बाद में)
5) Service Packages Carousel (बेसिक / प्रो / प्रीमियम बैज + डिलीवरी समय + अनुमानित कीमत ₹)
6) Interactive Budget Calculator Teaser (CTA to `/calculators/project-budget`)
7) YouTube & Instagram Showcase Strip ("जाकिर जीकर ऑफिशियल" + "जाकिर खंडवा")
8) Script Writing Preview Split Section (एक सैंपल स्क्रिप्ट का हुक/स्ट्रक्चर और उसका वीडियो असर)
9) 4-Step Work Process ("कैसे काम करते हैं": 1. बातचीत → 2. प्लान → 3. क्रिएशन → 4. डिलीवरी)
10) Client Testimonials Carousel (क्लाइंट का नाम, शहर और अनुभव)
11) Full-width WhatsApp / Project CTA Banner
12) FAQ Accordion in Hindi (expand/collapse with proper ARIA attributes)

5. PROJECT BUDGET CALCULATOR LOGIC (src/lib/calculator.js)
- Step 1 Inputs:
  * Service checkboxes: `website`, `scripts`, `thumbnails`, `videos`
  * Quantity / Scope (e.g., Website pages or package tier; number of scripts/thumbnails/videos per month)
  * Urgency toggle: Normal / Express (Fast Delivery +20%)
- Step 2 Output Breakdown:
  * Itemized INR estimate per selected service (formatted with `en-IN` locale)
  * Estimated delivery days
  * Total min–max budget range in ₹
  * CTA button: "इस अनुमान के साथ प्रोजेक्ट बुक करें" (pre-fills `estimated_budget` & selected services into `/book-project` form)

6. DATABASE SCHEMA (supabase/schema.sql)
Generate clean PostgreSQL DDL with indexes and Row-Level Security (RLS) policies for:
- `portfolio_items` (id, title, slug unique, category, style, client_name, result_metric, preview_image_url, excerpt_text, video_url, is_featured bool, sort_order int)
- `services` (id, name, slug unique, category, tier, price_inr numeric, delivery_days int, features_json jsonb, is_popular bool)
- `leads` (id, name, email, phone, city, service_interest, whatsapp_opt_in bool, timeline, estimated_budget, message, source_page, status default 'new', created_at timestamptz)
- `package_orders` (id, customer_name, phone, email, items_json jsonb, total_amount numeric, payment_status default 'demo', created_at timestamptz)
- `testimonials` (id, client_name, role_or_channel, city, quote, rating int, sort_order int)
- `content_items` (id, type, title, body, media_url, meta_json jsonb, sort_order int)
RLS Rules: Public SELECT on catalog/portfolio/services/testimonials/content_items; Public INSERT only on leads & package_orders (no public SELECT on customer PII).

7. UI/UX, ACCESSIBILITY & QUALITY RULES
- High-contrast dark cinematic theme (#0B0F19 background, #111827 cards, #F59E0B gold accent, #F9FAFB crisp white text, #9CA3AF muted secondary text) so YouTube thumbnails and visuals POP dramatically.
- Clean Devanagari typography with proper line-height so matras never clip or collide.
- Mobile-first responsiveness verified at 375px, 768px, and 1440px (no horizontal overflow).
- ZERO raw template strings in ARIA labels or headings.
- Form validation: Indian 10-digit mobile regex, email format, clear Hindi inline error messages, and instant success toast.
- Demo disclaimer pill in footer/checkout clearly stating "डेमो मोड — अभी केवल ऑर्डर रिक्वेस्ट सेव होती है"।

8. DELIVERABLES & VERIFICATION
1) Complete Next.js project structure + `.env.example` + `supabase/schema.sql` + `src/lib/seedData.js`.
2) README.md in simple Hindi/English with exact local run commands (`npm install`, `npm run dev`), Supabase setup, and 3-step Vercel deploy instructions.
3) Run `npm run build` and verify zero build errors, zero broken imports, and working interactive flows across Homepage, Portfolio filters, Package Cart, Project Budget Calculator, YouTube Hub, and Project Booking Form.
```
