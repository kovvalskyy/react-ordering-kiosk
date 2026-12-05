import { useMemo } from 'react';
import { useCatalog } from '@/hooks/useCatalog';
import { useI18n } from '@/store/I18nContext';
import { useSession } from '@/store/SessionContext';
import CategoryCard from '@/components/catalog/CategoryCard';
import GlobalFilters from '@/components/common/GlobalFilters';
import CodeScannerForm from '@/components/scanner/CodeScannerForm';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';

export default function HomePage() {
  const { catalog, loading, error } = useCatalog();
  const { t } = useI18n();
  const { activeTags, toggleTag, clearFilters } = useSession();

  const categories = catalog?.categories || [];
  const products = catalog?.products || [];
  const tags = catalog?.tags || [];

  const productCounts = useMemo(() => {
    const counts = new Map();

    for (const category of categories) {
      counts.set(category.id, 0);
    }

    for (const product of products) {
      const matchesAllTags = activeTags.every((tagId) => (product.tags || []).includes(tagId));
      if (!matchesAllTags) {
        continue;
      }

      counts.set(product.categoryId, (counts.get(product.categoryId) || 0) + 1);
    }

    return counts;
  }, [categories, products, activeTags]);

  const visibleCategories = useMemo(() => {
    if (!activeTags.length) {
      return categories;
    }
    return categories.filter((category) => (productCounts.get(category.id) || 0) > 0);
  }, [categories, productCounts, activeTags.length]);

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

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <h2>{t('home.heading')}</h2>
          <p>{t('home.subheading')}</p>
        </div>
      </section>

      <CodeScannerForm />

      <GlobalFilters tags={tags} activeTags={activeTags} onToggleTag={toggleTag} onClear={clearFilters} />

      <section className="grid-three">
        {visibleCategories.map((category) => (
          <CategoryCard
            key={category.id}
            category={{ id: category.id, name: t(category.nameKey), image: category.image }}
            description={t(category.descriptionKey)}
            productCount={productCounts.get(category.id) || 0}
          />
        ))}
      </section>
    </div>
  );
}
