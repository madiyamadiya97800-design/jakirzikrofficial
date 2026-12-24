export const CALCULATOR_SERVICES = [
  {
    id: 'website',
    title: 'वेबसाइट डेवलपमेंट',
    subtitle: 'Next.js, मोबाइल-फ्रेंडली, तेज़ और SEO-रेडी वेबसाइट',
    unitLabel: 'पेज / सेक्शन',
    basePrice: 6000,
    unitPrice: 1200,
    minQty: 1,
    maxQty: 15,
    defaultQty: 5,
    deliveryDaysBase: 5,
  },
  {
    id: 'scripts',
    title: 'यूट्यूब स्क्रिप्ट राइटिंग',
    subtitle: 'AI रिसर्च + हाई-रिटेंशन हुक और दमदार कहानी',
    unitLabel: 'स्क्रिप्ट',
    basePrice: 0,
    unitPrice: 499,
    minQty: 1,
    maxQty: 30,
    defaultQty: 4,
    deliveryDaysBase: 2,
  },
  {
    id: 'thumbnails',
    title: 'यूट्यूब थंबनेल डिज़ाइन',
    subtitle: 'हाई-CTR आकर्षक AI + ग्राफिक थंबनेल',
    unitLabel: 'थंबनेल',
    basePrice: 0,
    unitPrice: 299,
    minQty: 1,
    maxQty: 30,
    defaultQty: 4,
    deliveryDaysBase: 2,
  },
  {
    id: 'videos',
    title: 'AI वीडियो क्रिएशन व एडिटिंग',
    subtitle: 'रील्स/शॉर्ट्स या लॉन्ग यूट्यूब वीडियो एडिटिंग',
    unitLabel: 'वीडियो',
    basePrice: 0,
    unitPrice: 1499,
    minQty: 1,
    maxQty: 20,
    defaultQty: 2,
    deliveryDaysBase: 4,
  },
  {
    id: 'agent',
    title: 'कस्टम AI एजेंट / प्रॉम्प्ट सेटअप',
    subtitle: 'आपके काम के लिए पर्सनल AI ऑटोमेशन या प्रॉम्प्ट पैक',
    unitLabel: 'एजेंट',
    basePrice: 0,
    unitPrice: 1999,
    minQty: 1,
    maxQty: 5,
    defaultQty: 1,
    deliveryDaysBase: 4,
  },
];

export function calculateProjectBudget({ selectedIds = [], quantities = {}, express = false }) {
  const breakdown = [];
  let subtotal = 0;
  let totalDays = 0;

  for (const service of CALCULATOR_SERVICES) {
    if (!selectedIds.includes(service.id)) continue;
    const rawQty = Number(quantities[service.id] ?? service.defaultQty);
    const qty = Math.min(service.maxQty, Math.max(service.minQty, Number.isFinite(rawQty) ? rawQty : service.defaultQty));
    const itemTotal = service.basePrice + service.unitPrice * qty;

    subtotal += itemTotal;
    totalDays = Math.max(totalDays, service.deliveryDaysBase + Math.ceil(qty / 3));

    breakdown.push({
      id: service.id,
      title: service.title,
      qty,
      unitLabel: service.unitLabel,
      amount: itemTotal,
    });
  }

  const expressCharge = express ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal + expressCharge;
  const minBudget = Math.round(total * 0.9);
  const maxBudget = Math.round(total * 1.15);
  const deliveryDays = express ? Math.max(1, Math.ceil(totalDays * 0.6)) : totalDays;

  return {
    breakdown,
    subtotal,
    expressCharge,
    total,
    minBudget,
    maxBudget,
    deliveryDays,
  };
}
