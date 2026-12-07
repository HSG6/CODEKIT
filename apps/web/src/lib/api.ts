const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: { Accept: 'application/json', ...options.headers }
    });
    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Request failed (${response.status}): ${body.slice(0, 180) || response.statusText}`);
    }
    return (await response.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}

export interface GithubRepo {
  id: number;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  license: { spdx_id: string | null } | null;
  updated_at: string;
  pushed_at: string;
  default_branch: string;
  owner: { login: string; avatar_url: string };
}
export interface GithubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
  created_at: string;
}
export interface GithubSearch<T> {
  total_count: number;
  incomplete_results: boolean;
  items: T[];
}
export interface NpmPackage {
  name: string;
  description: string;
  'dist-tags': Record<string, string>;
  versions: Record<
    string,
    { dependencies?: Record<string, string>; license?: string; dist?: { unpackedSize?: number } }
  >;
  time: Record<string, string>;
  repository?: { url?: string };
  maintainers?: Array<{ name: string; email?: string }>;
}
export interface NpmSearch {
  objects: Array<{ package: { name: string; version: string; description: string; links?: { npm?: string } } }>;
}
export interface DownloadPoint {
  day: string;
  downloads: number;
}
export interface OsvVulnerability {
  id: string;
  summary: string;
  details?: string;
  aliases?: string[];
  affected?: Array<{
    package?: { ecosystem: string; name: string };
    ranges?: Array<{ type: string; events: Array<{ introduced?: string; fixed?: string }> }>;
    versions?: string[];
    database_specific?: { severity?: string };
  }>;
  modified?: string;
  published?: string;
  references?: Array<{ type: string; url: string }>;
}

export function githubHeaders(token?: string): HeadersInit {
  return token
    ? { Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' }
    : { 'X-GitHub-Api-Version': '2022-11-28' };
}
export async function getGithubUser(username: string, token?: string) {
  return request<GithubUser>(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    headers: githubHeaders(token)
  });
}
export async function getGithubUserRepos(username: string, token?: string) {
  return request<GithubRepo[]>(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=30&sort=updated`,
    { headers: githubHeaders(token) }
  );
}
export async function getGithubRepo(owner: string, repo: string, token?: string) {
  return request<GithubRepo>(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`, {
    headers: githubHeaders(token)
  });
}
export async function getGithubRepoContributors(owner: string, repo: string, token?: string) {
  return request<Array<{ login: string; avatar_url: string; contributions: number; html_url: string }>>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contributors?per_page=30`,
    { headers: githubHeaders(token) }
  );
}
export async function getGithubReleases(owner: string, repo: string, token?: string) {
  return request<Array<{ name: string; tag_name: string; published_at: string; html_url: string; body: string }>>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/releases?per_page=20`,
    { headers: githubHeaders(token) }
  );
}
export async function searchGithubRepos(query: string, token?: string) {
  return request<GithubSearch<GithubRepo>>(
    `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=20`,
    { headers: githubHeaders(token) }
  );
}
export async function searchGithubUsers(query: string, token?: string) {
  return request<GithubSearch<GithubUser>>(
    `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=20`,
    { headers: githubHeaders(token) }
  );
}
export async function getGithubEvents(token?: string) {
  return request<
    Array<{
      id: string;
      type: string;
      actor: { login: string; avatar_url: string };
      repo: { name: string; url: string };
      created_at: string;
    }>
  >('https://api.github.com/events?per_page=30', { headers: githubHeaders(token) });
}
export async function getGithubWorkflows(owner: string, repo: string, token?: string) {
  return request<{
    total_count: number;
    workflows: Array<{ id: number; name: string; path: string; state: string; html_url: string }>;
  }>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/actions/workflows?per_page=50`,
    { headers: githubHeaders(token) }
  );
}
export async function getGithubWorkflowContent(owner: string, repo: string, path: string, token?: string) {
  const result = await request<{ content: string; encoding: string; html_url: string }>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path.split('/').map(encodeURIComponent).join('/')}`,
    { headers: githubHeaders(token) }
  );
  return { ...result, content: result.encoding === 'base64' ? decodeBase64(result.content) : result.content };
}
function decodeBase64(value: string) {
  return decodeURIComponent(escape(atob(value.replace(/\n/g, ''))));
}
export async function getTrendingRepos(language = '') {
  const query = language ? `language:${language}` : '';
  const response = await searchGithubRepos(
    `${query} pushed:>${new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10)} stars:>100`
  );
  return {
    ...response,
    methodology: 'GitHub Search API: repositories updated in the last 30 days with 100+ stars, sorted by stars.'
  };
}
export async function getGoodFirstIssues() {
  return request<
    GithubSearch<
      GithubRepo & {
        open_issues: Array<{ id: number; title: string; html_url: string; labels: Array<{ name: string }> }>;
      }
    >
  >(
    'https://api.github.com/search/issues?q=label:%22good+first+issue%22+is:open+no:assignee&sort=created&order=desc&per_page=20',
    { headers: githubHeaders() }
  );
}
export async function getNpmPackage(name: string) {
  return request<NpmPackage>(`https://registry.npmjs.org/${encodeURIComponent(name)}`);
}
export async function searchNpmPackages(query: string) {
  return request<NpmSearch>(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(query)}&size=20`);
}
export async function getNpmDownloads(name: string, period: 'last-week' | 'last-month' | 'last-year' = 'last-week') {
  return request<{ downloads: number; start: string; end: string; package: string }>(
    `https://api.npmjs.org/downloads/point/${period}/${encodeURIComponent(name)}`
  );
}
export async function getNpmDownloadSeries(name: string) {
  return request<{ downloads: DownloadPoint[]; start: string; end: string; package: string }>(
    `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(name)}`
  );
}
export async function queryOsv(packageName: string, version?: string) {
  const packageData = { ecosystem: 'npm', name: packageName, ...(version ? { version } : {}) };
  return request<{ vulns: OsvVulnerability[] }>('https://api.osv.dev/v1/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ package: packageData })
  });
}
export async function getMarketplaceExtensions(query: string) {
  const response = await fetch('https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery', {
    method: 'POST',
    headers: { Accept: 'application/json;api-version=3.0-preview.1', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      filters: [{ criteria: [{ filterType: 10, value: query }], pageNumber: 1, pageSize: 20, sortBy: 4, sortOrder: 0 }],
      flags: 914
    })
  });
  if (!response.ok) throw new Error(`Marketplace request failed (${response.status})`);
  return response.json() as Promise<{
    results: Array<{
      extensions: Array<{
        publisher: { publisherName: string; displayName: string };
        extensionName: string;
        displayName: string;
        shortDescription: string;
        versions: Array<{
          version: string;
          publishedDate: string;
          files: Array<{ assetType: string; source: string }>;
        }>;
        statistics: Array<{ statisticName: string; value: number }>;
      }>;
    }>;
  }>;
}
export async function sendHttpRequest(url: string, options: RequestInit = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  const started = performance.now();
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    const body = await response.text();
    const headers = Object.fromEntries(response.headers.entries());
    return {
      status: response.status,
      statusText: response.statusText,
      headers,
      body,
      duration: Math.round(performance.now() - started)
    };
  } finally {
    clearTimeout(timeout);
  }
}
export { request };
