import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { useI18n } from '@/store/I18nContext';
import CartItemRow from '@/components/cart/CartItemRow';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/helpers';

export default function CartPage() {
  const { items, setQty, removeItem, clearCart, totals } = useCart();
  const { locale, t } = useI18n();
  const navigate = useNavigate();

  useEffect(() => {
    if (!items.length) {
      navigate('/', { replace: true });
    }
  }, [items.length, navigate]);

  if (!items.length) {
    return null;
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <h2>{t('cart.heading')}</h2>
        <p>{t('cart.itemsCount', { count: totals.count })}</p>
      </section>

      <section className="cart-list">
        {items.map((item) => (
          <CartItemRow
            key={item.id}
            item={item}
            onIncrease={() => setQty(item.id, item.qty + 1)}
            onDecrease={() => setQty(item.id, item.qty - 1)}
            onRemove={() => removeItem(item.id)}
          />
        ))}
      </section>

      <Card>
        <p className="total-line">
          {t('cart.subtotal')}: <strong>{formatCurrency(totals.subtotal, locale)}</strong>
        </p>

        <div className="row-actions">
          <Button variant="danger" onClick={clearCart}>
            {t('cart.clear')}
          </Button>

          <Link to="/checkout">
            <Button>{t('cart.goCheckout')}</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
