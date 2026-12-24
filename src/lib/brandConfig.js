/**
 * एक ही जगह से पूरी वेबसाइट की जानकारी बदलें।
 * भविष्य में अपना नंबर, ईमेल, यूट्यूब/इंस्टाग्राम लिंक या UPI QR यहाँ अपडेट करें।
 */
export const BRAND_CONFIG = {
  brandName: 'शेख जाकिर',
  brandEnglish: 'Jakir Website Developer',
  channelBrand: 'जाकिर ज़िक्र ऑफिशियल',
  domain: 'jakirzikrofficial.com',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://jakirzikrofficial.com',
  tagline: 'AI से संचालित वेबसाइट डेवलपमेंट, दमदार यूट्यूब स्क्रिप्ट, हाई-CTR थंबनेल और वीडियो क्रिएशन',
  shortRole: 'वेबसाइट डेवलपर • स्क्रिप्ट राइटर • यूट्यूब क्रिएटर • AI डिज़ाइनर',
  location: 'खंडवा, मध्य प्रदेश (पूरे भारत में ऑनलाइन सेवा)',
  phoneDisplay: '+91 77478 97252',
  phoneRaw: '7747897252',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917747897252',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'madiyamadiya97800@gmail.com',
  youtubeName: 'जाकिर ज़िक्र ऑफिशियल',
  youtubeUrl: 'https://www.youtube.com/', // बाद में अपने चैनल का असली लिंक यहाँ डालें
  instagramName: 'जाकिर खंडवा',
  instagramUrl: 'https://www.instagram.com/jakirkhandwa?avpt=MXEyZDUxbGhkNDFpag==',
  upiId: '7747897252@upi', // डेमो UPI ID — बाद में अपनी असली UPI ID डालें
  profileImage: '/images/jakir.jpeg',
  logoImage: '/images/sjc-logo.jpg',
  isDemoMode: true,
};

export function getWhatsAppUrl(message = '') {
  const base = `https://wa.me/${BRAND_CONFIG.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
