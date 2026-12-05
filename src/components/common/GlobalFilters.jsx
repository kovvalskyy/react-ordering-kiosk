import { useI18n } from '@/store/I18nContext';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

export default function GlobalFilters({ tags, activeTags, onToggleTag, onClear }) {
  const { t } = useI18n();

  return (
    <Card
      title={t('filters.heading')}
      footer={
        <Button variant="ghost" onClick={onClear}>
          {t('filters.clear')}
        </Button>
      }
    >
      <div className="badge-row filters-badge-row">
        {tags.map((tag) => (
          <Badge
            key={tag.id}
            className="filter-badge"
            active={activeTags.includes(tag.id)}
            onClick={() => onToggleTag(tag.id)}
          >
            {t(tag.labelKey)}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
