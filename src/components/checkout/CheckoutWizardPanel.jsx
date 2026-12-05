import { useActionState, useEffect, useMemo, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useCheckoutWizard } from '@/store/CheckoutWizardContext';
import { useI18n } from '@/store/I18nContext';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/lib/helpers';
import Stepper from '@/components/ui/Stepper';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';

const paymentOptions = ['card', 'cash', 'blik'];
const pickupOptions = ['takeaway', 'dinein'];

function StepOneSubmitButton({ label, disabled = false }) {
  const { pending } = useFormStatus();
  const isDisabled = pending || disabled;

  return (
    <Button type="submit" loading={pending} disabled={isDisabled}>
      {label}
    </Button>
  );
}

export default function CheckoutWizardPanel() {
  const navigate = useNavigate();
  const clearedOnSuccessRef = useRef(false);
  const [finalizedOrder, setFinalizedOrder] = useState({
    items: [],
    subtotal: 0
  });

  const { step, method, pickupType, orderNumber, goNext } = useCheckoutWizard();
  const { items, totals, clearCart } = useCart();
  const { locale, t } = useI18n();
  const [selectedMethod, setSelectedMethod] = useState(method);
  const [stepOneState, stepOneAction] = useActionState(
    async (_prevState, formData) => {
      const nextMethod = String(formData.get('method') || '').trim();
      const nextPickupType = String(formData.get('pickupType') || 'takeaway');

      if (!nextMethod) {
        return {
          ok: false,
          message: t('checkout.errorMethodRequired')
        };
      }

      goNext({
        method: nextMethod,
        pickupType: nextPickupType
      });

      return {
        ok: true,
        message: ''
      };
    },
    { ok: true, message: '' }
  );

  const steps = useMemo(
    () => [
      { id: 'method', label: t('checkout.step.method') },
      { id: 'processing', label: t('checkout.step.processing') },
      { id: 'success', label: t('checkout.step.success') }
    ],
    [t]
  );

  useEffect(() => {
    if (step !== 3) {
      clearedOnSuccessRef.current = false;
      return;
    }

    if (clearedOnSuccessRef.current) {
      return;
    }

    clearedOnSuccessRef.current = true;
    setFinalizedOrder({
      items: items.map((item) => ({ ...item })),
      subtotal: totals.subtotal
    });
    clearCart();
  }, [step, items, totals.subtotal, clearCart]);

  const handleNewOrder = () => {
    navigate('/');
  };

  const summaryItems = step === 3 ? finalizedOrder.items : items;
  const summarySubtotal = step === 3 ? finalizedOrder.subtotal : totals.subtotal;

  return (
    <div>
      <Stepper steps={steps} currentStep={step} />

      {step === 1 ? (
        <Card title={t('checkout.payment')}>
          <form className="checkout-form" action={stepOneAction}>
            <fieldset className="fieldset">
              <legend>{t('checkout.payment')}</legend>
              {paymentOptions.map((option) => (
                <label key={option} className="option-row">
                  <input
                    type="radio"
                    name="method"
                    value={option}
                    defaultChecked={method === option}
                    onChange={() => setSelectedMethod(option)}
                  />
                  <span>{t(`payment.${option}`)}</span>
                </label>
              ))}
            </fieldset>

            <fieldset className="fieldset">
              <legend>{t('checkout.pickup')}</legend>
              {pickupOptions.map((option) => (
                <label key={option} className="option-row">
                  <input type="radio" name="pickupType" value={option} defaultChecked={pickupType === option} />
                  <span>{t(`pickup.${option}`)}</span>
                </label>
              ))}
            </fieldset>

            {!stepOneState.ok && stepOneState.message ? (
              <p className="status-message error">{stepOneState.message}</p>
            ) : null}

            <div className="row-actions">
              <StepOneSubmitButton label={t('checkout.next')} disabled={!selectedMethod} />
            </div>
          </form>
        </Card>
      ) : null}

      {step === 2 ? (
        <Card title={t('checkout.step.processing')}>
          <p className="centered-row">
            <Spinner /> {t('checkout.processingText')}
          </p>
        </Card>
      ) : null}

      {step === 3 ? (
        <Card title={t('checkout.successTitle')}>
          <p className="ticket-number">
            <strong>{t('checkout.orderNumber')}:</strong> {orderNumber || '---'}
          </p>

          <div className="summary-block">
            <p>
              <strong>{t('checkout.payment')}:</strong> {t(`payment.${method}`)}
            </p>
            <p>
              <strong>{t('checkout.pickup')}:</strong> {t(`pickup.${pickupType}`)}
            </p>
          </div>

          <h4>{t('checkout.summary')}</h4>
          <ul className="simple-list">
            {summaryItems.map((item) => (
              <li key={item.id}>
                {item.qty}x {t(item.productNameKey)} - {formatCurrency(item.unitPrice * item.qty, locale)}
              </li>
            ))}
          </ul>

          <p className="total-line">
            {t('cart.subtotal')}: <strong>{formatCurrency(summarySubtotal, locale)}</strong>
          </p>

          <div className="row-actions">
            <Button onClick={handleNewOrder}>{t('checkout.newOrder')}</Button>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
