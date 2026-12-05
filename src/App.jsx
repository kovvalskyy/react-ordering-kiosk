import { lazy, Suspense } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppProviders from '@/components/common/AppProviders';
import AppShell from '@/components/layout/AppShell';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import HomePage from '@/pages/HomePage';
import CategoryPage from '@/pages/CategoryPage';
import CartPage from '@/pages/CartPage';
import { useI18n } from '@/store/I18nContext';

const ProductPage = lazy(() => import('@/pages/ProductPage'));
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'));
const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter;

function RouteFallback() {
  const { t } = useI18n();

  return (
    <Card>
      <p className="centered-row">
        <Spinner /> {t('status.loading')}
      </p>
    </Card>
  );
}

export default function App() {
  return (
    <AppProviders>
      <Router>
        <AppShell>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/category/:categoryId" element={<CategoryPage />} />
              <Route path="/product/:productId" element={<ProductPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AppShell>
      </Router>
    </AppProviders>
  );
}
