export function formatCurrency(value, locale = 'pl') {
  return new Intl.NumberFormat(locale === 'pl' ? 'pl-PL' : 'en-US', {
    style: 'currency',
    currency: 'PLN',
    minimumFractionDigits: 2
  }).format(value);
}

export function clampQty(value) {
  if (!Number.isFinite(value)) {
    return 1;
  }
  return Math.max(1, Math.floor(value));
}

export function buildSignature(productId, variantId, config) {
  const removed = [...(config.removedIngredientIds || [])].sort().join(',');
  const addons = [...(config.selectedAddonIds || [])].sort().join(',');
  return `${productId}::${variantId}::removed=${removed}::addons=${addons}`;
}
