export const INR_RATE = 84;

export function formatINR(usdValue, options = {}) {
  const value = Math.round(Number(usdValue || 0) * INR_RATE);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
    ...options,
  }).format(value);
}
