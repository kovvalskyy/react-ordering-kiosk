import { Link } from 'react-router-dom';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function CategoryCard({ category, description, productCount }) {
  return (
    <Link to={`/category/${category.id}`} className="card-link" aria-label={category.name}>
      <Card title={category.name} subtitle={description} footer={<Badge>{productCount}</Badge>}>
        <img className="card-media" src={category.image} alt={category.name} />
      </Card>
    </Link>
  );
}
