import React from 'react';
import { Noto_Sans_Devanagari, Poppins } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/CartContext';
import { PreferencesProvider } from '@/components/PreferencesContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { BRAND_CONFIG } from '@/lib/brandConfig';

const devanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-devanagari',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  title: {
    default: `${BRAND_CONFIG.brandName} | ${BRAND_CONFIG.brandEnglish} — ${BRAND_CONFIG.domain}`,
    template: `%s | ${BRAND_CONFIG.brandName}`,
  },
  description:
    'शेख जाकिर (Jakir Website Developer / जाकिर ज़िक्र ऑफिशियल) — AI से संचालित वेबसाइट डेवलपमेंट, यूट्यूब स्क्रिप्ट राइटिंग, थंबनेल डिज़ाइन, वीडियो क्रिएशन, AI प्रॉम्प्ट लाइब्रेरी और AI एजेंट्स।',
  keywords: [
    'Jakir Website Developer',
    'jakirzikrofficial.com',
    'Web Developer in Khandwa',
    'YouTube Script Writer Hindi',
    'Thumbnail Designer Hindi',
    'AI Prompt Library Hindi',
    'जाकिर ज़िक्र ऑफिशियल',
    'जाकिर खंडवा',
  ],
  openGraph: {
    title: `${BRAND_CONFIG.brandName} | ${BRAND_CONFIG.domain}`,
    description: BRAND_CONFIG.tagline,
    type: 'website',
    locale: 'hi_IN',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi" className={`${devanagari.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <PreferencesProvider>
          <CartProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <FloatingWhatsApp />
          </CartProvider>
        </PreferencesProvider>
      </body>
    </html>
  );
}
