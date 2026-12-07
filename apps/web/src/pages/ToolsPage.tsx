import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { categories, tools } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { useLocale } from '../i18n';
import { PageHeader } from '../components/CodeWorkspace';

export function ToolsPage() {
  const { locale, t } = useLocale();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const category = params.get('category') ?? 'all';
  const filtered = useMemo(
    () =>
      tools.filter(
        (tool) =>
          (category === 'all' || tool.category === category) &&
          `${tool.name} ${tool.nameAr} ${tool.description} ${tool.descriptionAr} ${tool.tags.join(' ')}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [category, query]
  );
  return (
    <div>
      <PageHeader
        eyebrow={t('Toolbox')}
        title={t('All tools')}
        description={
          locale === 'ar'
            ? `${filtered.length} أداة عملية عبر مساحة عمل واحدة.`
            : `${filtered.length} practical tools in one coherent workspace.`
        }
      />
      <div className="filter-bar">
        <label className="filter-search">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('Filter tools…')} />
        </label>
        <div className="filter-pills">
          <button className={category === 'all' ? 'active' : ''} onClick={() => setParams({})}>
            {t('All')}
          </button>
          {categories.map((item) => (
            <button
              className={category === item.id ? 'active' : ''}
              key={item.id}
              onClick={() => setParams({ category: item.id })}
            >
              {locale === 'ar' ? item.labelAr : item.label}
            </button>
          ))}
        </div>
        <span className="filter-count">
          <SlidersHorizontal size={15} />
          {filtered.length}
        </span>
      </div>
      <div className="tool-grid tool-grid-four">
        {filtered.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="empty-state large">
          <Search size={28} />
          <h3>{t('No tools match')}</h3>
          <p>{t('Try another search term or category.')}</p>
        </div>
      )}
    </div>
  );
}
