# jakirzikrofficial.com — शेख जाकिर (Jakir Website Developer)

**AI से संचालित प्रीमियम हिंदी वेबसाइट** — वेबसाइट डेवलपमेंट, यूट्यूब स्क्रिप्ट राइटिंग, हाई-CTR थंबनेल डिज़ाइन, वीडियो क्रिएशन, **AI प्रॉम्प्ट लाइब्रेरी (फ्री + पेड QR कोड)** और **AI एजेंट्स स्टोर**।

## 1. अपने कंप्यूटर पर चलाने का तरीका (Local Run)

```powershell
npm.cmd install
npm.cmd run dev
```

इसके बाद ब्राउज़र में खोलें: **`http://localhost:3000`**

## 2. अपनी असली जानकारी कहाँ बदलें?

सारी मुख्य जानकारी एक ही आसान फ़ाइल में है:
- `src/lib/brandConfig.js` — नाम, मोबाइल/व्हाट्सएप (`7747897252`), ईमेल (`madiyamadiya97800@gmail.com`), यूट्यूब/इंस्टाग्राम लिंक, UPI ID और फोटो।
- `public/images/jakir.jpeg` — आपकी प्रोफ़ाइल फोटो (पहले से लगी हुई है)।
- `src/lib/seedData.js` — पोर्टफोलियो आइटम, सेवा पैकेज, AI प्रॉम्प्ट्स और AI एजेंट्स की कीमत/जानकारी।

## 3. Supabase डेटाबेस (वैकल्पिक — अभी बिना इसके भी डेमो मोड में चलेगी)

1. [supabase.com](https://supabase.com) पर फ्री प्रोजेक्ट बनाएं।
2. SQL Editor में जाकर `supabase/schema.sql` चलाएं।
3. `.env.example` की कॉपी `.env.local` नाम से बनाएं और `NEXT_PUBLIC_SUPABASE_URL` तथा `NEXT_PUBLIC_SUPABASE_ANON_KEY` डालें।

## 4. Vercel पर फ्री लाइव (₹0 में) कैसे करें?

1. इस फ़ोल्डर को GitHub पर अपलोड करें।
2. [vercel.com](https://vercel.com) पर जाकर अपना GitHub रिपॉजिटरी चुनें और **Deploy** दबाएं।
3. अपना डोमेन **`jakirzikrofficial.com`** Settings → Domains में जोड़ दें।
