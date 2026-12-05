import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCatalog } from '@/hooks/useCatalog';
import { useI18n } from '@/store/I18nContext';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';
import ConfiguratorPanel from '@/components/product/ConfiguratorPanel';
import { formatCurrency } from '@/lib/helpers';

export default function ProductPage() {
  const params = useParams();
  const productId = String(params.productId || '');

  const { catalog, loading, error } = useCatalog();
  const { locale, t } = useI18n();

  const product = useMemo(() => {
    return (catalog?.products || []).find((entry) => entry.id === productId) || null;
  }, [catalog, productId]);
  const category = useMemo(() => {
    if (!product) {
      return null;
    }
    return (catalog?.categories || []).find((entry) => entry.id === product.categoryId) || null;
  }, [catalog, product]);
  const categoryImage = category?.image || '';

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

  if (!product) {
    return <Card>{t('product.notFound')}</Card>;
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <h2>{t(product.nameKey)}</h2>
          <p>{t(product.descriptionKey)}</p>
        </div>

        <Link className="inline-link" to={`/category/${product.categoryId}`}>
          {t('category.backToNamed', { name: category ? t(category.nameKey) : '' })}
        </Link>
      </section>

      <Card>
        {categoryImage ? <img className="product-hero-image" src={categoryImage} alt={t(product.nameKey)} /> : null}
        <div className="product-overview">
          <p>{formatCurrency(product.basePrice, locale)}</p>
          <div className="badge-row">
            {(product.tags || []).map((tagId) => (
              <Badge key={tagId}>{t(`tag.${tagId}`)}</Badge>
            ))}
          </div>
        </div>
      </Card>

      <ConfiguratorPanel product={product} />
    </div>
  );
}
