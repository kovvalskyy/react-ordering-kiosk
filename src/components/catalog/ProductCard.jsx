import { Link } from 'react-router-dom';
import { memo } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/helpers';

function ProductCard({ product, locale, t, imageSrc }) {
  return (
    <Link to={`/product/${product.id}`} className="card-link" aria-label={t(product.nameKey)}>
      <Card title={t(product.nameKey)} subtitle={t(product.descriptionKey)}>
        <img className="card-media" src={imageSrc} alt={t(product.nameKey)} />
        <div className="product-card-meta">
          <p>{formatCurrency(product.basePrice, locale)}</p>
          <div className="badge-row">
            {(product.tags || []).map((tagId) => (
              <Badge key={tagId}>{t(`tag.${tagId}`)}</Badge>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  );
}

export default memo(ProductCard);
