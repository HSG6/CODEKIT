import { useEffect, useState } from 'react';
import { useLocale } from '../i18n';
import { AlertTriangle, Download, ExternalLink, Loader2, Package, Search, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/CodeWorkspace';
import { getNpmDownloads, getNpmPackage, getNpmDownloadSeries, searchNpmPackages, type NpmPackage } from '../lib/api';

export function PackagePage({ mode = 'npm-package-explorer' }: { mode?: string }) {
  const { t } = useLocale();
  const isSearch = mode === 'npm-package-search';
  const [input, setInput] = useState(isSearch ? 'react' : 'zod');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pkg, setPkg] = useState<NpmPackage | null>(null);
  const [downloads, setDownloads] = useState<{ downloads: number; start: string; end: string } | null>(null);
  const [series, setSeries] = useState<Array<{ day: string; downloads: number }>>([]);
  const [results, setResults] = useState<
    Array<{ package: { name: string; version: string; description: string; links?: { npm?: string } } }>
  >([]);
  const [updatedAt, setUpdatedAt] = useState('');
  async function load() {
    setLoading(true);
    setError('');
    try {
      if (isSearch) {
        const result = await searchNpmPackages(input);
        setResults(result.objects);
      } else {
        setPkg(await getNpmPackage(input));
        if (mode === 'npm-downloads') {
          setDownloads(await getNpmDownloads(input));
          setSeries((await getNpmDownloadSeries(input)).downloads);
        }
      }
      setUpdatedAt(new Date().toISOString());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('npm request failed'));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    void load();
  }, []);
  return (
    <div>
      <PageHeader
        eyebrow={t('Package intelligence')}
        title={t(isSearch ? 'npm package search' : 'npm package explorer')}
        description={t('Official npm Registry and npm downloads API data. Download counts are not unique users.')}
      >
        <span className="source-badge">
          <span className="status-dot" />
          npm Registry
        </span>
      </PageHeader>
      <div className="api-workspace">
        <div className="api-search-row">
          <div className="input-with-icon">
            <Package size={18} />
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t('Exact package name')}
            />
          </div>
          <button className="button button-primary" onClick={() => void load()} disabled={loading}>
            {loading ? <Loader2 size={16} className="spin" /> : <Search size={16} />}
            {t(isSearch ? 'Search' : 'Inspect')}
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
            {t('Reading npm registry…')}
          </div>
        )}
        {!loading && results.length > 0 && (
          <div className="repo-list">
            {results.map((item) => (
              <a
                className="repo-row"
                href={item.package.links?.npm}
                target="_blank"
                rel="noreferrer"
                key={item.package.name}
              >
                <div>
                  <strong>{item.package.name}</strong>
                  <p>{item.package.description}</p>
                  <span className="repo-tags">
                    <em>v{item.package.version}</em>
                  </span>
                </div>
                <ExternalLink size={15} />
              </a>
            ))}
          </div>
        )}
        {!loading && pkg && <PackageResult pkg={pkg} downloads={downloads} series={series} />}
        {updatedAt && (
          <div className="data-attribution">
            <span>{t('Source: npm Registry · npm downloads API')}</span>
            <span>
              {t('Last updated:')} {new Date(updatedAt).toLocaleString()}
            </span>
            <a href="https://github.com/npm/registry/blob/master/docs/REGISTRY-API.md" target="_blank" rel="noreferrer">
              {t('API docs')} <ExternalLink size={12} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function PackageResult({
  pkg,
  downloads,
  series
}: {
  pkg: NpmPackage;
  downloads: { downloads: number; start: string; end: string } | null;
  series: Array<{ day: string; downloads: number }>;
}) {
  const { t } = useLocale();
  const latest = pkg['dist-tags']?.latest;
  const version = latest ? pkg.versions?.[latest] : undefined;
  const dependencies = version?.dependencies ?? {};
  const publishedAt = latest ? pkg.time?.[latest] : undefined;
  const max = Math.max(...series.map((point) => point.downloads), 1);
  return (
    <div className="result-columns">
      <section className="data-card package-summary">
        <div className="package-title">
          <span className="tool-icon tool-icon-packages">
            <Package size={19} />
          </span>
          <div>
            <h2>{pkg.name}</h2>
            <p>{pkg.description}</p>
          </div>
        </div>
        <div className="metric-grid">
          <Metric label="Latest version" value={latest || '—'} />
          <Metric label="License" value={version?.license || t('Not detected')} />
          <Metric
            label="Unpacked size"
            value={
              version?.dist?.unpackedSize ? `${(version.dist.unpackedSize / 1024).toFixed(1)} KB` : t('Unavailable')
            }
          />
          <Metric label="Dependencies" value={Object.keys(dependencies).length} />
        </div>
        <div className="repo-meta">
          <span>
            {t('Published:')} <b>{publishedAt ? new Date(publishedAt).toLocaleDateString() : t('Unavailable')}</b>
          </span>
          <span>
            {t('Maintainer:')} <b>{pkg.maintainers?.[0]?.name || t('Not published')}</b>
          </span>
          <span>
            {t('Versions:')} <b>{Object.keys(pkg.versions || {}).length}</b>
          </span>
        </div>
        {pkg.repository?.url && (
          <a className="text-link" href={pkg.repository.url.replace('git+', '')} target="_blank" rel="noreferrer">
            {t('Repository')} <ExternalLink size={13} />
          </a>
        )}
      </section>
      <section className="data-card">
        <div className="card-heading">
          <h3>{t('Latest version dependencies')}</h3>
          <ShieldCheck size={17} />
        </div>
        {Object.keys(dependencies).length ? (
          <div className="dependency-list">
            {Object.entries(dependencies).map(([name, range]) => (
              <div key={name}>
                <code>{name}</code>
                <span>{range}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-inline">{t('No runtime dependencies published for this version.')}</div>
        )}
      </section>
      {downloads && (
        <section className="data-card wide">
          <div className="card-heading">
            <div>
              <span className="eyebrow">{t('Downloads')}</span>
              <h3>{downloads.downloads.toLocaleString()}</h3>
            </div>
            <span className="period-label">
              {downloads.start} → {downloads.end}
            </span>
          </div>
          {series.length > 0 && (
            <div className="download-chart">
              {series.map((point) => (
                <div key={point.day} title={`${point.day}: ${point.downloads.toLocaleString()}`}>
                  <i style={{ height: `${Math.max(4, (point.downloads / max) * 100)}%` }} />
                  <span>{point.day.slice(-2)}</span>
                </div>
              ))}
            </div>
          )}
          <p className="data-note">
            <Download size={13} />
            {t('Downloads are API requests, not unique users.')}
          </p>
        </section>
      )}
    </div>
  );
}
function Metric({ label, value }: { label: string; value: string | number }) {
  const { t } = useLocale();
  return (
    <div className="metric">
      <strong>{value}</strong>
      <span>{t(label)}</span>
    </div>
  );
}
