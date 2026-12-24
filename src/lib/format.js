export function formatINR(amount) {
  const numeric = Number(amount || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(numeric);
}

export function validateIndianPhone(phone) {
  const cleaned = String(phone || '').replace(/\D/g, '');
  const trimmed = cleaned.length === 12 && cleaned.startsWith('91') ? cleaned.slice(2) : cleaned;
  return /^[6-9]\d{9}$/.test(trimmed);
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}
