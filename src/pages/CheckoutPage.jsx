import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { CheckoutWizardProvider, useCheckoutWizard } from '@/store/CheckoutWizardContext';
import { useI18n } from '@/store/I18nContext';
import CheckoutWizardPanel from '@/components/checkout/CheckoutWizardPanel';

function CheckoutContent() {
  const { totals } = useCart();
  const { step } = useCheckoutWizard();
  const { t } = useI18n();
  const navigate = useNavigate();
  const shouldRedirect = !totals.count && step !== 3;

  useEffect(() => {
    if (shouldRedirect) {
      navigate('/', { replace: true });
    }
  }, [shouldRedirect, navigate]);

  if (shouldRedirect) {
    return null;
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <h2>{t('checkout.heading')}</h2>
      </section>

      <CheckoutWizardPanel />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <CheckoutWizardProvider>
      <CheckoutContent />
    </CheckoutWizardProvider>
  );
}
