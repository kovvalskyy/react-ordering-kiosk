import { I18nProvider } from '@/store/I18nContext';
import { SessionProvider } from '@/store/SessionContext';
import { CartProvider } from '@/store/CartContext';

export default function AppProviders({ children }) {
  return (
    <I18nProvider>
      <SessionProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </SessionProvider>
    </I18nProvider>
  );
}
