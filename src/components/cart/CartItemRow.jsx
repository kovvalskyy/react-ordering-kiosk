import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useI18n } from '@/store/I18nContext';
import { formatCurrency } from '@/lib/helpers';

export default function CartItemRow({ item, onIncrease, onDecrease, onRemove }) {
  const { locale, t } = useI18n();

  return (
    <Card title={t(item.productNameKey)} subtitle={t(item.variantNameKey)}>
      {item.removedIngredientKeys?.length ? (
        <p>
          {t('pricing.removedIngredients')}: {item.removedIngredientKeys.map((key) => t(key)).join(', ')}
        </p>
      ) : null}

      {item.selectedAddonKeys?.length ? (
        <p>
          {t('pricing.addons')}: {item.selectedAddonKeys.map((key) => t(key)).join(', ')}
        </p>
      ) : null}

      <div className="cart-row">
        <div className="qty-controls">
          <Button variant="ghost" onClick={onDecrease}>
            -
          </Button>
          <span>{item.qty}</span>
          <Button variant="ghost" onClick={onIncrease}>
            +
          </Button>
        </div>

        <strong>{formatCurrency(item.unitPrice * item.qty, locale)}</strong>

        <Button variant="danger" onClick={onRemove}>
          {t('cart.remove')}
        </Button>
      </div>
    </Card>
  );
}
