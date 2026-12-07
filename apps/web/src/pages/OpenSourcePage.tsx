import { useEffect, useState } from 'react';
import { useLocale } from '../i18n';
import { AlertTriangle, ExternalLink, GitFork, Github, Loader2, Scale, Search, Sprout, Star } from 'lucide-react';
import { PageHeader } from '../components/CodeWorkspace';
import { getGoodFirstIssues, getTrendingRepos, type GithubRepo } from '../lib/api';

interface IssueItem {
  id: number;
  title: string;
  html_url: string;
  repository_url: string;
  labels: Array<{ name: string }>;
  user?: { login: string; avatar_url: string };
}
export function OpenSourcePage() {
  const { t } = useLocale();
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [issues, setIssues] = useState<IssueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [methodology, setMethodology] = useState('');
  async function load() {
    setLoading(true);
    setError('');
    try {
      const trending = await getTrendingRepos();
      setRepos(trending.items);
      setMethodology(trending.methodology);
      const result = await getGoodFirstIssues();
      setIssues(result.items as unknown as IssueItem[]);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('GitHub request failed'));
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
        eyebrow={t('Open source hub')}
        title={t('Find your next contribution')}
        description={t(
          'Real GitHub search results for active repositories and beginner-friendly issues. No artificial ranking scores.'
        )}
      >
        <span className="source-badge">
          <span className="status-dot" />
          GitHub Search API
        </span>
      </PageHeader>
      {error && (
        <div className="error-banner">
          <AlertTriangle size={17} />
          {error}
        </div>
      )}
      {loading && (
        <div className="loading-state">
          <Loader2 size={22} className="spin" />
          {t('Discovering projects…')}
        </div>
      )}
      <section className="opensource-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t('Active repositories')}</span>
            <h2>{t('Projects worth exploring')}</h2>
          </div>
          <span className="methodology-note">
            {methodology || t('Ranked by GitHub stars among recently updated repositories.')}
          </span>
        </div>
        <div className="repo-grid">
          {repos.map((repo) => (
            <article className="opensource-card" key={repo.id}>
              <div className="repo-card-head">
                <span className="tool-icon tool-icon-opensource">
                  <Github size={18} />
                </span>
                <a href={repo.html_url} target="_blank" rel="noreferrer" aria-label={t('Open repository')}>
                  <ExternalLink size={15} />
                </a>
              </div>
              <h3>{repo.full_name}</h3>
              <p>{repo.description || t('No public description.')}</p>
              <div className="repo-tags">
                <em>
                  <Star size={12} />
                  {repo.stargazers_count.toLocaleString()}
                </em>
                <em>
                  <GitFork size={12} />
                  {repo.forks_count.toLocaleString()}
                </em>
                {repo.language && <em>{repo.language}</em>}
                {repo.license?.spdx_id && (
                  <em>
                    <Scale size={12} />
                    {repo.license.spdx_id}
                  </em>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="opensource-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t('Good first issues')}</span>
            <h2>{t('Start contributing')}</h2>
          </div>
        </div>
        <div className="issue-list">
          {issues.map((issue) => (
            <a className="issue-row" href={issue.html_url} target="_blank" rel="noreferrer" key={issue.id}>
              <span className="issue-icon">
                <Sprout size={17} />
              </span>
              <div>
                <strong>{issue.title}</strong>
                <span>{issue.labels.map((label) => label.name).join(' · ')}</span>
              </div>
              <ExternalLink size={14} />
            </a>
          ))}
        </div>
      </section>
      <div className="data-attribution">
        <span>{t('Source: GitHub REST Search API')}</span>
        <span>
          {t('Last updated:')} {new Date().toLocaleString()}
        </span>
        <a href="https://docs.github.com/en/rest/search/search" target="_blank" rel="noreferrer">
          {t('API docs')} <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
}
