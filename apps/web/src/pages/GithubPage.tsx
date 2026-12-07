import { useEffect, useState } from 'react';
import { useLocale } from '../i18n';
import { ExternalLink, Github, Loader2, Search, Users, AlertTriangle } from 'lucide-react';
import { PageHeader } from '../components/CodeWorkspace';
import {
  getGithubEvents,
  getGithubReleases,
  getGithubRepo,
  getGithubRepoContributors,
  getGithubUser,
  getGithubUserRepos,
  getGithubWorkflows,
  searchGithubRepos,
  searchGithubUsers,
  type GithubRepo,
  type GithubUser
} from '../lib/api';

export function GithubPage({ mode = 'github-profile-analyzer' }: { mode?: string }) {
  const { t } = useLocale();
  const isProfile = mode === 'github-profile-analyzer';
  const isRepo = ['github-repository-analyzer', 'github-contributors', 'github-releases'].includes(mode);
  const isActions = mode === 'github-actions';
  const isSearch = mode === 'github-search';
  const isUsers = mode === 'github-user-search';
  const [input, setInput] = useState(
    isRepo || isActions ? 'HSG6/CodeKit' : isProfile ? 'octocat' : isUsers ? 'torvalds' : ''
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [profile, setProfile] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [repo, setRepo] = useState<GithubRepo | null>(null);
  const [contributors, setContributors] = useState<
    Array<{ login: string; avatar_url: string; contributions: number; html_url: string }>
  >([]);
  const [releases, setReleases] = useState<
    Array<{ name: string; tag_name: string; published_at: string; html_url: string; body: string }>
  >([]);
  const [events, setEvents] = useState<
    Array<{
      id: string;
      type: string;
      actor: { login: string; avatar_url: string };
      repo: { name: string; url: string };
      created_at: string;
    }>
  >([]);
  const [searchResults, setSearchResults] = useState<GithubRepo[]>([]);
  const [userResults, setUserResults] = useState<GithubUser[]>([]);
  const [workflows, setWorkflows] = useState<
    Array<{ id: number; name: string; path: string; state: string; html_url: string }>
  >([]);
  const [updatedAt, setUpdatedAt] = useState('');
  async function load() {
    setLoading(true);
    setError('');
    try {
      if (isProfile) {
        const user = await getGithubUser(input);
        setProfile(user);
        setRepos(await getGithubUserRepos(input));
      } else if (isRepo) {
        const [owner, name] = input.split('/');
        if (!owner || !name) throw new Error(t('Use owner/repository'));
        setRepo(await getGithubRepo(owner, name));
        setContributors(await getGithubRepoContributors(owner, name));
        setReleases(await getGithubReleases(owner, name));
      } else if (isActions) {
        const [owner, name] = input.split('/');
        if (!owner || !name) throw new Error(t('Use owner/repository'));
        setWorkflows((await getGithubWorkflows(owner, name)).workflows);
      } else if (isSearch) {
        const result = await searchGithubRepos(input);
        setSearchResults(result.items);
      } else if (isUsers) {
        const result = await searchGithubUsers(input);
        setUserResults(result.items);
      } else {
        setEvents(await getGithubEvents());
      }
      setUpdatedAt(new Date().toISOString());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('GitHub request failed'));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (mode === 'github-events') void load();
  }, [mode]);
  return (
    <div>
      <PageHeader
        eyebrow={t('GitHub intelligence')}
        title={t(
          mode === 'github-profile-analyzer'
            ? 'Profile analyzer'
            : mode === 'github-repository-analyzer'
              ? 'Repository analyzer'
              : mode === 'github-search'
                ? 'Repository search'
                : mode === 'github-user-search'
                  ? 'User search'
                  : mode === 'github-contributors'
                    ? 'Contributor explorer'
                    : mode === 'github-releases'
                      ? 'Release explorer'
                      : mode === 'github-actions'
                        ? 'Actions workflow explorer'
                        : 'Public events viewer'
        )}
        description={t('Public GitHub REST API data with source attribution and honest error states.')}
      >
        <span className="source-badge">
          <span className="status-dot" />
          GitHub REST API
        </span>
      </PageHeader>
      <div className="api-workspace">
        <div className="api-search-row">
          <div className="input-with-icon">
            <Github size={18} />
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={isRepo || isActions ? 'owner/repository' : t('Search public GitHub…')}
              disabled={mode === 'github-events'}
            />
          </div>
          <button
            className="button button-primary"
            onClick={() => void load()}
            disabled={loading || mode === 'github-events'}
          >
            {loading ? <Loader2 size={16} className="spin" /> : <Search size={16} />}
            {t(mode === 'github-search' || mode === 'github-user-search' ? 'Search' : 'Analyze')}
          </button>
        </div>
        {mode === 'github-events' && (
          <p className="hint">
            {t(
              'The public events endpoint returns recent activity across GitHub. Authenticated events are never inferred.'
            )}
          </p>
        )}
        {error && (
          <div className="error-banner">
            <AlertTriangle size={17} />
            <span>{error}</span>
          </div>
        )}
        {loading && (
          <div className="loading-state">
            <Loader2 size={22} className="spin" />
            <span>{t('Loading from GitHub…')}</span>
          </div>
        )}
        {!loading && profile && <ProfileResult profile={profile} repos={repos} />}
        {!loading && repo && <RepoResult repo={repo} contributors={contributors} releases={releases} />}
        {!loading && searchResults.length > 0 && <RepoList repos={searchResults} />}
        {!loading && userResults.length > 0 && <UserList users={userResults} />}
        {!loading && workflows.length > 0 && <WorkflowList workflows={workflows} />}
        {!loading && events.length > 0 && <EventList events={events} />}
        {updatedAt && (
          <div className="data-attribution">
            <span>{t('Source: GitHub REST API')}</span>
            <span>
              {t('Last updated:')} {new Date(updatedAt).toLocaleString()}
            </span>
            <a href="https://docs.github.com/en/rest" target="_blank" rel="noreferrer">
              {t('API docs')} <ExternalLink size={12} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileResult({ profile, repos }: { profile: GithubUser; repos: GithubRepo[] }) {
  const { t } = useLocale();
  return (
    <div className="result-columns">
      <section className="data-card profile-card">
        <div className="profile-head">
          <img src={profile.avatar_url} alt="" width="64" height="64" />
          <div>
            <h2>{profile.login}</h2>
            <p>{profile.bio || t('No public bio')}</p>
            <a href={profile.html_url} target="_blank" rel="noreferrer">
              {t('View GitHub profile')} <ExternalLink size={12} />
            </a>
          </div>
        </div>
        <div className="metric-grid">
          <Metric label="Public repos" value={profile.public_repos} />
          <Metric label="Followers" value={profile.followers} />
          <Metric label="Following" value={profile.following} />
          <Metric label="Joined" value={new Date(profile.created_at).toLocaleDateString()} />
        </div>
      </section>
      <section className="data-card">
        <div className="card-heading">
          <h3>{t('Recent repositories')}</h3>
          <span>
            {repos.length} {t('loaded')}
          </span>
        </div>
        <RepoList repos={repos.slice(0, 10)} />
      </section>
    </div>
  );
}
function RepoResult({
  repo,
  contributors,
  releases
}: {
  repo: GithubRepo;
  contributors: Array<{ login: string; avatar_url: string; contributions: number; html_url: string }>;
  releases: Array<{ name: string; tag_name: string; published_at: string; html_url: string; body: string }>;
}) {
  const { t } = useLocale();
  return (
    <div className="result-columns">
      <section className="data-card">
        <div className="card-heading">
          <div>
            <span className="eyebrow">{t('Repository')}</span>
            <h2>{repo.full_name}</h2>
          </div>
          <a
            className="icon-button"
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            aria-label={t('Open repository')}
          >
            <ExternalLink size={16} />
          </a>
        </div>
        <p className="muted">{repo.description || t('No public description')}</p>
        <div className="metric-grid">
          <Metric label="Stars" value={repo.stargazers_count} />
          <Metric label="Forks" value={repo.forks_count} />
          <Metric label="Open issues" value={repo.open_issues_count} />
          <Metric label="Language" value={repo.language || '—'} />
        </div>
        <div className="repo-meta">
          <span>
            {t('Default branch:')} <b>{repo.default_branch}</b>
          </span>
          <span>
            {t('Updated:')} <b>{new Date(repo.updated_at).toLocaleDateString()}</b>
          </span>
          <span>
            {t('License:')} <b>{repo.license?.spdx_id || t('Not detected')}</b>
          </span>
        </div>
      </section>
      <section className="data-card">
        <div className="card-heading">
          <h3>{t('Contributors')}</h3>
          <Users size={17} />
        </div>
        {contributors.length ? (
          <div className="contributor-list">
            {contributors.map((item) => (
              <a href={item.html_url} target="_blank" rel="noreferrer" key={item.login}>
                <img src={item.avatar_url} alt="" width="30" height="30" />
                <span>{item.login}</span>
                <b>{item.contributions}</b>
              </a>
            ))}
          </div>
        ) : (
          <Empty text="No public contributor data returned." />
        )}
      </section>
      <section className="data-card wide">
        <div className="card-heading">
          <h3>{t('Latest releases')}</h3>
          <span>
            {releases.length} {t('releases')}
          </span>
        </div>
        {releases.length ? (
          releases.slice(0, 5).map((release) => (
            <a className="release-row" href={release.html_url} target="_blank" rel="noreferrer" key={release.tag_name}>
              <span className="release-tag">{release.tag_name}</span>
              <span>{release.name || release.tag_name}</span>
              <small>{new Date(release.published_at).toLocaleDateString()}</small>
            </a>
          ))
        ) : (
          <Empty text="No public releases found." />
        )}
      </section>
    </div>
  );
}
function RepoList({ repos }: { repos: GithubRepo[] }) {
  const { t } = useLocale();
  return (
    <div className="repo-list">
      {repos.map((repo) => (
        <a className="repo-row" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}>
          <div>
            <strong>{repo.full_name}</strong>
            <p>{repo.description || t('No description provided.')}</p>
            <span className="repo-tags">
              {repo.language && <em>{repo.language}</em>}
              <em>★ {repo.stargazers_count.toLocaleString()}</em>
              <em>⑂ {repo.forks_count.toLocaleString()}</em>
            </span>
          </div>
          <ExternalLink size={15} />
        </a>
      ))}
    </div>
  );
}
function UserList({ users }: { users: GithubUser[] }) {
  const { t } = useLocale();
  return (
    <div className="repo-list">
      {users.map((user) => (
        <a className="repo-row" href={user.html_url} target="_blank" rel="noreferrer" key={user.login}>
          <img src={user.avatar_url} alt="" width="42" height="42" />
          <div>
            <strong>{user.login}</strong>
            <p>{user.bio || t('No public bio')}</p>
            <span className="repo-tags">
              <em>
                {user.public_repos} {t('repos')}
              </em>
              <em>
                {user.followers} {t('followers')}
              </em>
            </span>
          </div>
          <ExternalLink size={15} />
        </a>
      ))}
    </div>
  );
}
function WorkflowList({
  workflows
}: {
  workflows: Array<{ id: number; name: string; path: string; state: string; html_url: string }>;
}) {
  const { t } = useLocale();
  return (
    <section className="data-card wide">
      <div className="card-heading">
        <h3>{t('GitHub Actions workflows')}</h3>
        <span>
          {workflows.length} {t('workflows')}
        </span>
      </div>
      <div className="repo-list">
        {workflows.map((workflow) => (
          <a className="repo-row" href={workflow.html_url} target="_blank" rel="noreferrer" key={workflow.id}>
            <div>
              <strong>{workflow.name}</strong>
              <p>{workflow.path}</p>
            </div>
            <span className="tag">{workflow.state}</span>
            <ExternalLink size={15} />
          </a>
        ))}
      </div>
    </section>
  );
}
function EventList({
  events
}: {
  events: Array<{
    id: string;
    type: string;
    actor: { login: string; avatar_url: string };
    repo: { name: string; url: string };
    created_at: string;
  }>;
}) {
  return (
    <div className="repo-list">
      {events.map((event) => (
        <div className="repo-row" key={event.id}>
          <img src={event.actor.avatar_url} alt="" width="38" height="38" />
          <div>
            <strong>{event.actor.login}</strong>
            <p>
              {event.type} · {event.repo.name}
            </p>
            <small>{new Date(event.created_at).toLocaleString()}</small>
          </div>
        </div>
      ))}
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
function Empty({ text }: { text: string }) {
  const { t } = useLocale();
  return <div className="empty-inline">{t(text)}</div>;
}
