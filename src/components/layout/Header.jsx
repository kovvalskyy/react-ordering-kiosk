import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '@/store/I18nContext';
import { useCart } from '@/hooks/useCart';
import Badge from '@/components/ui/Badge';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

function isActive(pathname, href) {
  if (href === '/') {
    return pathname === '/';
  }
  return pathname.startsWith(href);
}

export default function Header() {
  const location = useLocation();
  const pathname = location.pathname;
  const { t } = useI18n();
  const { totals } = useCart();
  const hasItems = totals.count > 0;

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <h1>{t('app.title')}</h1>
      </div>

      <nav className="main-nav" aria-label="Main navigation">
        <Link className={isActive(pathname, '/') ? 'nav-link is-active' : 'nav-link'} to="/">
          {t('nav.home')}
        </Link>
        {hasItems ? (
          <Link className={isActive(pathname, '/cart') ? 'nav-link is-active' : 'nav-link'} to="/cart">
            {t('nav.cart')} <Badge>{totals.count}</Badge>
          </Link>
        ) : (
          <span className="nav-link is-disabled" aria-disabled="true">
            {t('nav.cart')} <Badge>{totals.count}</Badge>
          </span>
        )}
        {hasItems ? (
          <Link className={isActive(pathname, '/checkout') ? 'nav-link is-active' : 'nav-link'} to="/checkout">
            {t('nav.checkout')}
          </Link>
        ) : (
          <span className="nav-link is-disabled" aria-disabled="true">
            {t('nav.checkout')}
          </span>
        )}
      </nav>

      <div className="topbar-actions">
        <LanguageSwitcher />
      </div>
    </header>
  );
}
