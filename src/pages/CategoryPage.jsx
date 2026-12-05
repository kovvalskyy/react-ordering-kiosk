import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCatalog } from '@/hooks/useCatalog';
import { useSession } from '@/store/SessionContext';
import { useI18n } from '@/store/I18nContext';
import ProductCard from '@/components/catalog/ProductCard';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';

export default function CategoryPage() {
  const params = useParams();
  const categoryId = String(params.categoryId || '');

  const { catalog, loading, error } = useCatalog();
  const { activeTags } = useSession();
  const { locale, t } = useI18n();

  const category = useMemo(() => {
    return (catalog?.categories || []).find((entry) => entry.id === categoryId) || null;
  }, [catalog, categoryId]);

  const products = useMemo(() => {
    return (catalog?.products || []).filter((product) => {
      if (product.categoryId !== categoryId) {
        return false;
      }

      return activeTags.every((tagId) => (product.tags || []).includes(tagId));
    });
  }, [catalog, categoryId, activeTags]);

  if (loading) {
    return (
      <Card>
        <p className="centered-row">
          <Spinner /> {t('status.loading')}
        </p>
      </Card>
    );
  }

  if (error) {
    return <Card>{t('status.error')}</Card>;
  }

  if (!category) {
    return <Card>{t('category.notFound')}</Card>;
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <h2>{t(category.nameKey)}</h2>
          <p>{t(category.descriptionKey)}</p>
        </div>
        <Link className="inline-link" to="/">
          {t('category.backToSelection')}
        </Link>
      </section>

      {products.length === 0 ? <Card>{t('category.empty')}</Card> : null}

      <section className="grid-three">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} locale={locale} t={t} imageSrc={category.image} />
        ))}
      </section>
    </div>
  );
}
