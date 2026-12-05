import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CheckoutWizardContext = createContext(null);

function generateOrderNumber() {
  const value = Math.floor(Math.random() * 999) + 1;
  return String(value).padStart(3, '0');
}

export function CheckoutWizardProvider({ children }) {
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState('');
  const [pickupType, setPickupType] = useState('takeaway');
  const [orderNumber, setOrderNumber] = useState('');

  const goNext = useCallback(
    (payload = {}) => {
      if (step === 1) {
        const selectedMethod = payload.method || method;
        const selectedPickupType = payload.pickupType || pickupType;

        if (!selectedMethod) {
          return;
        }

        setMethod(selectedMethod);
        setPickupType(selectedPickupType);
        setOrderNumber('');
        setStep(2);
      }
    },
    [step, method, pickupType]
  );

  useEffect(() => {
    if (step !== 2) return;

    const timer = setTimeout(() => {
      setOrderNumber(generateOrderNumber());
      setStep(3);
    }, 1600);
    return () => clearTimeout(timer);
  }, [step]);

  const value = useMemo(
    () => ({
      step,
      method,
      pickupType,
      orderNumber,
      goNext
    }),
    [step, method, pickupType, orderNumber, goNext]
  );

  return <CheckoutWizardContext.Provider value={value}>{children}</CheckoutWizardContext.Provider>;
}

export function useCheckoutWizard() {
  const context = useContext(CheckoutWizardContext);
  if (!context) {
    throw new Error('useCheckoutWizard must be used within CheckoutWizardProvider');
  }
  return context;
}
