function roundPrice(value) {
  return Math.round(value * 100) / 100;
}

export function calculatePrice(product, variantId, config = {}, session = {}) {
  if (!product) {
    return {
      unitPrice: 0,
      breakdown: []
    };
  }

  const selectedVariant = (product.variants || []).find((variant) => variant.id === variantId) || null;
  const removedIngredientIds = new Set(config.removedIngredientIds || []);
  const selectedAddonIds = new Set(config.selectedAddonIds || []);

  const breakdown = [];
  let runningPrice = Number(product.basePrice || 0);

  breakdown.push({
    key: 'pricing.base',
    amount: roundPrice(product.basePrice || 0)
  });

  if (selectedVariant && selectedVariant.priceModifier) {
    runningPrice += Number(selectedVariant.priceModifier);
    breakdown.push({
      key: 'pricing.variant',
      amount: roundPrice(selectedVariant.priceModifier)
    });
  }

  let removedTotal = 0;
  for (const ingredient of product.defaultIngredients || []) {
    if (removedIngredientIds.has(ingredient.id)) {
      removedTotal += Number(ingredient.price || 0);
    }
  }

  if (removedTotal > 0) {
    runningPrice -= removedTotal;
    breakdown.push({
      key: 'pricing.removedIngredients',
      amount: -roundPrice(removedTotal)
    });
  }

  let addonsTotal = 0;
  for (const addon of product.addons || []) {
    if (!selectedAddonIds.has(addon.id)) {
      continue;
    }

    if (addon.hidden && !(session.unlockedOptions || []).includes(addon.id)) {
      continue;
    }

    addonsTotal += Number(addon.price || 0);
  }

  if (addonsTotal > 0) {
    runningPrice += addonsTotal;
    breakdown.push({
      key: 'pricing.addons',
      amount: roundPrice(addonsTotal)
    });
  }

  for (const rule of product.pricingRules || []) {
    if (rule.type !== 'bundleSetPrice') {
      continue;
    }

    const matches = (rule.triggerAddonIds || []).every((addonId) => selectedAddonIds.has(addonId));
    if (!matches) {
      continue;
    }

    const bundleAddonsTotal = (rule.triggerAddonIds || []).reduce((sum, addonId) => {
      const addon = (product.addons || []).find((entry) => entry.id === addonId);
      return sum + Number(addon?.price || 0);
    }, 0);

    const bundleBaseline = Number(product.basePrice || 0) + bundleAddonsTotal;
    const targetBundlePrice = Number(rule.setPrice || bundleBaseline);
    const delta = roundPrice(targetBundlePrice - bundleBaseline);

    runningPrice += delta;

    breakdown.push({
      key: rule.labelKey,
      amount: delta
    });
  }

  return {
    unitPrice: roundPrice(runningPrice),
    breakdown
  };
}
