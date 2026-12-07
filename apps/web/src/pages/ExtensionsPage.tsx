import { useEffect, useState } from 'react';
import { useLocale } from '../i18n';
import { AlertTriangle, Blocks, ExternalLink, Loader2, Search, Star } from 'lucide-react';
import { PageHeader } from '../components/CodeWorkspace';
import { getMarketplaceExtensions } from '../lib/api';

interface Extension {
  publisher: { publisherName: string; displayName: string };
  extensionName: string;
  displayName: string;
  shortDescription: string;
  versions: Array<{ version: string; publishedDate: string; files?: Array<{ assetType: string; source: string }> }>;
  statistics: Array<{ statisticName: string; value: number }>;
}

export function ExtensionsPage() {
  const { t } = useLocale();
  const [query, setQuery] = useState('prettier');
  const [extensions, setExtensions] = useState<Extension[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  async function search() {
    setLoading(true);
    setError('');
    try {
      const result = await getMarketplaceExtensions(query);
      setExtensions(result.results[0]?.extensions ?? []);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('Marketplace request failed'));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    void search();
  }, []);
  return (
    <div>
      <PageHeader
        eyebrow={t('Extension hub')}
        title={t('VS Code extension search')}
        description={t(
          'Discover real extensions from the official Visual Studio Marketplace. Metrics are labeled with their marketplace source.'
        )}
      >
        <span className="source-badge">
          <span className="status-dot" />
          VS Code Marketplace
        </span>
      </PageHeader>
      <div className="api-workspace">
        <div className="api-search-row">
          <div className="input-with-icon">
            <Blocks size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('Search extensions')}
            />
          </div>
          <button className="button button-primary" onClick={() => void search()} disabled={loading}>
            {loading ? <Loader2 size={16} className="spin" /> : <Search size={16} />}
            {t('Search')}
          </button>
        </div>
        {error && (
          <div className="error-banner">
            <AlertTriangle size={17} />
            {error}
          </div>
        )}
        {loading && (
          <div className="loading-state">
            <Loader2 size={22} className="spin" />
            {t('Searching Marketplace…')}
          </div>
        )}
        <div className="extension-grid">
          {extensions.map((extension) => {
            const { t } = useLocale();
            const stats = Object.fromEntries(extension.statistics.map((item) => [item.statisticName, item.value]));
            const version = extension.versions?.[0];
            return (
              <article
                className="extension-card"
                key={`${extension.publisher.publisherName}.${extension.extensionName}`}
              >
                <div className="extension-icon">
                  <Blocks size={22} />
                </div>
                <h3>{extension.displayName}</h3>
                <p>{extension.shortDescription}</p>
                <span className="extension-publisher">{extension.publisher.displayName}</span>
                <div className="extension-meta">
                  <span>v{version?.version ?? '—'}</span>
                  <span>★ {stats.install?.toLocaleString() ?? t('Unavailable')}</span>
                  <span>
                    ★ {stats.averagerating?.toFixed(1) ?? '—'} {t('rating')}
                  </span>
                </div>
                <a
                  className="text-link"
                  href={`https://marketplace.visualstudio.com/items?itemName=${extension.publisher.publisherName}.${extension.extensionName}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('Open marketplace')} <ExternalLink size={13} />
                </a>
              </article>
            );
          })}
        </div>
        {extensions.length === 0 && !loading && !error && (
          <div className="empty-state large">
            <Blocks size={28} />
            <h3>{t('No extensions returned')}</h3>
            <p>{t('Try a broader marketplace search term.')}</p>
          </div>
        )}
        <div className="data-attribution">
          <span>{t('Source: Visual Studio Marketplace API')}</span>
          <span>{t('Install counts are marketplace installs, not unique users')}</span>
          <a href="https://code.visualstudio.com/api" target="_blank" rel="noreferrer">
            {t('API docs')} <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
