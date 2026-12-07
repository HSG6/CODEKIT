import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Heart, Sparkles } from 'lucide-react';
import { featuredTools, latestTools, toolById, tools } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { useAppState } from '../state/AppState';
import { useLocale } from '../i18n';
import { PageHeader } from '../components/CodeWorkspace';

export function DashboardPage() {
  const { favorites, recent } = useAppState();
  const { locale, t } = useLocale();
  const favoriteTools = favorites.map((id) => toolById.get(id)).filter(Boolean);
  const recentTools = recent.map((id) => toolById.get(id)).filter(Boolean);
  return (
    <div>
      <PageHeader eyebrow="CodeKit" title={t('dashboard')} description={t('dashboardDescription')}>
        <Link className="button button-primary" to={`/${locale}/tools`}>
          <Sparkles size={16} />
          {t('browseTools')}
        </Link>
      </PageHeader>
      <div className="dashboard-stats">
        <div>
          <strong>{tools.length}</strong>
          <span>{t('Available tools')}</span>
        </div>
        <div>
          <strong>{favorites.length}</strong>
          <span>{t('Favorites')}</span>
        </div>
        <div>
          <strong>{recent.length}</strong>
          <span>{t('Recently opened')}</span>
        </div>
        <div>
          <strong>EN / AR</strong>
          <span>{t('Languages')}</span>
        </div>
      </div>
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>{t('favorites')}</h2>
            <p>{t('Your most useful tools, stored locally.')}</p>
          </div>
        </div>
        {favoriteTools.length ? (
          <div className="tool-grid tool-grid-four">
            {favoriteTools.map((tool) => tool && <ToolCard key={tool.id} tool={tool} compact />)}
          </div>
        ) : (
          <div className="empty-state">
            <Heart size={24} />
            <h3>{t('noFavorites')}</h3>
            <p>{t('Tap the bookmark on any tool to keep it close.')}</p>
          </div>
        )}
      </section>
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>{t('recent')}</h2>
            <p>{t('Pick up exactly where you left off.')}</p>
          </div>
        </div>
        {recentTools.length ? (
          <div className="recent-list">
            {recentTools.map(
              (tool) =>
                tool && (
                  <Link key={tool.id} to={`/${locale}${tool.route}`}>
                    <span className="recent-icon">
                      <Clock3 size={15} />
                    </span>
                    <span>
                      <strong>{locale === 'ar' ? tool.nameAr : tool.name}</strong>
                      <small>{locale === 'ar' ? tool.descriptionAr : tool.description}</small>
                    </span>
                    <ArrowRight size={15} />
                  </Link>
                )
            )}
          </div>
        ) : (
          <div className="empty-state">
            <Clock3 size={24} />
            <h3>{t('No recent tools')}</h3>
            <p>{t('Tools you open will appear here.')}</p>
          </div>
        )}
      </section>
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>{t('popular')}</h2>
            <p>{t('A curated starting point.')}</p>
          </div>
        </div>
        <div className="tool-grid tool-grid-four">
          {featuredTools.slice(0, 4).map((tool) => (
            <ToolCard key={tool.id} tool={tool} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
