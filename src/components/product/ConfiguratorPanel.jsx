import { useActionState, useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { calculatePrice } from '@/lib/calculatePrice';
import { formatCurrency } from '@/lib/helpers';
import { useI18n } from '@/store/I18nContext';
import { useSession } from '@/store/SessionContext';
import { useCart } from '@/hooks/useCart';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

function AddToCartSubmitButton({ label }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" loading={pending} disabled={pending}>
      {label}
    </Button>
  );
}

export default function ConfiguratorPanel({ product }) {
  const navigate = useNavigate();
  const { locale, t } = useI18n();
  const { unlockedOptions } = useSession();
  const { addItem } = useCart();

  const [variantId, setVariantId] = useState(product.variants?.[0]?.id || '');
  const [removedIngredientIds, setRemovedIngredientIds] = useState([]);
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);
  const [submitState, addToCartAction] = useActionState(
    async (_prevState, formData) => {
      const submittedVariantId = String(formData.get('variant') || '').trim();
      const finalVariantId = submittedVariantId || variantId;
      const chosenVariant =
        (product.variants || []).find((variant) => variant.id === finalVariantId) || product.variants?.[0] || null;

      if (!chosenVariant) {
        return {
          ok: false,
          message: t('product.errorVariantRequired')
        };
      }

      const removedIngredientKeys = (product.defaultIngredients || [])
        .filter((ingredient) => removedIngredientIds.includes(ingredient.id))
        .map((ingredient) => ingredient.nameKey);

      const selectedAddonKeys = (product.addons || [])
        .filter((addon) => selectedAddonIds.includes(addon.id))
        .map((addon) => addon.nameKey);

      const priceResult = calculatePrice(
        product,
        finalVariantId,
        {
          removedIngredientIds,
          selectedAddonIds
        },
        {
          unlockedOptions
        }
      );

      addItem({
        productId: product.id,
        productNameKey: product.nameKey,
        variantId: chosenVariant.id,
        variantNameKey: chosenVariant.nameKey,
        removedIngredientIds: [...removedIngredientIds],
        selectedAddonIds: [...selectedAddonIds],
        removedIngredientKeys,
        selectedAddonKeys,
        unitPrice: priceResult.unitPrice
      });

      navigate('/');

      return {
        ok: true,
        message: ''
      };
    },
    { ok: true, message: '' }
  );

  const visibleAddons = useMemo(() => {
    return (product.addons || []).filter((addon) => !addon.hidden || unlockedOptions.includes(addon.id));
  }, [product.addons, unlockedOptions]);

  const priceResult = useMemo(() => {
    return calculatePrice(
      product,
      variantId,
      {
        removedIngredientIds,
        selectedAddonIds
      },
      {
        unlockedOptions
      }
    );
  }, [product, variantId, removedIngredientIds, selectedAddonIds, unlockedOptions]);

  const toggleIngredient = (ingredientId) => {
    setRemovedIngredientIds((prevRemoved) => {
      if (prevRemoved.includes(ingredientId)) {
        return prevRemoved.filter((id) => id !== ingredientId);
      }
      return [...prevRemoved, ingredientId];
    });
  };

  const toggleAddon = (addonId) => {
    setSelectedAddonIds((prevAddons) => {
      if (prevAddons.includes(addonId)) {
        return prevAddons.filter((id) => id !== addonId);
      }
      return [...prevAddons, addonId];
    });
  };

  return (
    <form className="configurator" action={addToCartAction}>
      <div className="config-grid">
        <Card title={t('product.variant')}>
          <div className="simple-list">
            {(product.variants || []).map((variant) => (
              <label key={variant.id} className="option-row">
                <input
                  type="radio"
                  name="variant"
                  value={variant.id}
                  checked={variantId === variant.id}
                  onChange={() => setVariantId(variant.id)}
                />
                <span>{t(variant.nameKey)}</span>
                <span>{formatCurrency(product.basePrice + (variant.priceModifier || 0), locale)}</span>
              </label>
            ))}
          </div>
        </Card>

        <Card title={t('product.ingredients')}>
          <div className="simple-list">
            {(product.defaultIngredients || []).map((ingredient) => (
              <label key={ingredient.id} className="option-row">
                <input
                  type="checkbox"
                  checked={!removedIngredientIds.includes(ingredient.id)}
                  onChange={() => toggleIngredient(ingredient.id)}
                />
                <span>{t(ingredient.nameKey)}</span>
              </label>
            ))}
          </div>
        </Card>

        <Card title={t('product.addons')}>
          <div className="simple-list">
            {visibleAddons.map((addon) => (
              <label key={addon.id} className="option-row">
                <input
                  type="checkbox"
                  checked={selectedAddonIds.includes(addon.id)}
                  onChange={() => toggleAddon(addon.id)}
                />
                <span>{t(addon.nameKey)}</span>
                <span>{formatCurrency(addon.price || 0, locale)}</span>
                {addon.hidden ? <Badge>{t('product.hiddenUnlocked')}</Badge> : null}
              </label>
            ))}
          </div>
        </Card>

        <Card title={t('product.totalUnit')}>
          <ul className="price-breakdown">
            {priceResult.breakdown.map((line, index) => (
              <li key={`${line.key}-${index}`} className={line.amount < 0 ? 'negative' : ''}>
                <span>{t(line.key)}</span>
                <span>
                  {line.amount > 0 ? '+' : ''}
                  {formatCurrency(line.amount, locale)}
                </span>
              </li>
            ))}
          </ul>

          <p className="total-line">
            {t('product.totalUnit')}: <strong>{formatCurrency(priceResult.unitPrice, locale)}</strong>
          </p>

          {submitState.message && !submitState.ok ? <p className="status-message error">{submitState.message}</p> : null}

          <AddToCartSubmitButton label={t('product.addToCart')} />
        </Card>
      </div>
    </form>
  );
}
