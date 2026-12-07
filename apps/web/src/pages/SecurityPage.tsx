import { useState } from 'react';
import { useLocale } from '../i18n';
import { valid as validSemver } from 'semver';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Loader2,
  LockKeyhole,
  ScanSearch,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import { PageHeader } from '../components/CodeWorkspace';
import { Editor, Output, ResultNotice } from '../components/CodeWorkspace';
import { CopyButton } from '../components/CopyButton';
import { analyzeSecurityHeaders, scanSecrets, validateEnv } from '@codekit/core';
import { queryOsv, type OsvVulnerability } from '../lib/api';

export function SecurityPage({ mode = 'osv-scanner' }: { mode?: string }) {
  if (mode === 'npm-vulnerability-scanner') return <NpmManifestScanner />;
  if (mode === 'secret-scanner') return <SecretScanner />;
  if (mode === 'env-validator') return <EnvValidator />;
  if (mode === 'headers-inspector') return <HeadersInspector />;
  return <OsvScanner />;
}
function NpmManifestScanner() {
  const { t } = useLocale();
  const [manifest, setManifest] = useState(
    '{\n  "name": "example-app",\n  "dependencies": {\n    "lodash": "4.17.20",\n    "express": "4.18.2"\n  }\n}'
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<
    Array<{ name: string; declared: string; exact: boolean; vulns: OsvVulnerability[] }>
  >([]);
  const [updatedAt, setUpdatedAt] = useState('');
  async function scan() {
    setLoading(true);
    setError('');
    setResults([]);
    try {
      const parsed = JSON.parse(manifest) as {
        dependencies?: Record<string, string>;
        devDependencies?: Record<string, string>;
      };
      const dependencies = { ...parsed.dependencies, ...parsed.devDependencies };
      const entries = Object.entries(dependencies).slice(0, 80);
      if (!entries.length) throw new Error(t('No dependencies were found in the manifest'));
      const collected: Array<{ name: string; declared: string; exact: boolean; vulns: OsvVulnerability[] }> = [];
      for (let index = 0; index < entries.length; index += 5) {
        const batch = entries.slice(index, index + 5);
        const batchResults = await Promise.all(
          batch.map(async ([name, declared]) => {
            const exact = Boolean(validSemver(declared.replace(/^[~^]/, '')));
            const result = await queryOsv(name, exact ? declared.replace(/^[~^]/, '') : undefined);
            return { name, declared, exact, vulns: result.vulns };
          })
        );
        collected.push(...batchResults);
      }
      setResults(collected);
      setUpdatedAt(new Date().toISOString());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('Manifest scan failed'));
    } finally {
      setLoading(false);
    }
  }
  const affected = results.reduce((sum, result) => sum + result.vulns.length, 0);
  return (
    <div>
      <PageHeader
        eyebrow={t('Security center')}
        title={t('npm vulnerability scanner')}
        description={t(
          'Parse a package.json locally, then query OSV for its declared dependencies. Exact versions are matched precisely; unresolved ranges are labeled conservatively.'
        )}
      >
        <span className="source-badge">
          <span className="status-dot" />
          OSV API
        </span>
      </PageHeader>
      <div className="api-workspace">
        <div className="security-scan-grid">
          <Editor value={manifest} onChange={setManifest} label={t('package.json content')} minHeight={320} />
          <div className="scan-summary">
            <button className="button button-primary" onClick={() => void scan()} disabled={loading}>
              {loading ? <Loader2 size={16} className="spin" /> : <ScanSearch size={16} />}
              {t('Scan manifest')}
            </button>
            {results.length > 0 && (
              <div className="scan-summary-card">
                <strong>{affected}</strong>
                <span>{t('advisory records returned')}</span>
                <small>
                  {results.length} {t('dependencies queried')}
                </small>
              </div>
            )}
          </div>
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
            {t('Querying OSV in small batches…')}
          </div>
        )}
        {results.length > 0 && (
          <div className="manifest-results">
            {results.map((result) => (
              <div className="manifest-package" key={result.name}>
                <div className="manifest-package-head">
                  <div>
                    <strong>{result.name}</strong>
                    <span>
                      {t('declared')} {result.declared} · {t(result.exact ? 'exact version' : 'range unresolved')}
                    </span>
                  </div>
                  <em className={result.vulns.length ? 'has-advisories' : 'no-advisories'}>
                    {result.vulns.length} {t('records')}
                  </em>
                </div>
                {result.vulns.map((vuln) => (
                  <a
                    className="manifest-advisory"
                    href={vuln.references?.[0]?.url || `https://osv.dev/vulnerability/${vuln.id}`}
                    target="_blank"
                    rel="noreferrer"
                    key={vuln.id}
                  >
                    <ShieldAlert size={15} />
                    <span>
                      <strong>{vuln.id}</strong>
                      <small>
                        {vuln.summary || t('Security advisory')} · {t('severity:')}{' '}
                        {vuln.affected?.[0]?.database_specific?.severity || t('not provided by source')}
                      </small>
                    </span>
                    <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            ))}
          </div>
        )}
        {updatedAt && (
          <div className="data-attribution">
            <span>{t('Source: OSV.dev API')}</span>
            <span>
              {t('Last updated:')} {new Date(updatedAt).toLocaleString()}
            </span>
            <a href="https://google.github.io/osv.dev/api/" target="_blank" rel="noreferrer">
              {t('API docs')} <ExternalLink size={12} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function OsvScanner() {
  const { t } = useLocale();
  const [name, setName] = useState('lodash');
  const [version, setVersion] = useState('4.17.20');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<OsvVulnerability[]>([]);
  const [updatedAt, setUpdatedAt] = useState('');
  async function scan() {
    setLoading(true);
    setError('');
    try {
      const result = await queryOsv(name, version);
      setResults(result.vulns);
      setUpdatedAt(new Date().toISOString());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('OSV request failed'));
    } finally {
      setLoading(false);
    }
  }
  return (
    <div>
      <PageHeader
        eyebrow={t('Security center')}
        title={t('OSV vulnerability lookup')}
        description={t(
          'Query the public OSV database for the exact package ecosystem and version. Findings are advisory data, not a claim that a project is safe.'
        )}
      >
        <span className="source-badge">
          <span className="status-dot" />
          OSV API
        </span>
      </PageHeader>
      <div className="api-workspace">
        <div className="scanner-input">
          <label>
            <span>{t('Package name')}</span>
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="lodash" />
          </label>
          <label>
            <span>{t('Version')}</span>
            <input value={version} onChange={(event) => setVersion(event.target.value)} placeholder="4.17.20" />
          </label>
          <button className="button button-primary" onClick={() => void scan()} disabled={loading}>
            {loading ? <Loader2 size={16} className="spin" /> : <ScanSearch size={16} />}
            {t('Scan package')}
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
            {t('Querying OSV…')}
          </div>
        )}
        {!loading && results.length === 0 && !error && (
          <div className="empty-state large">
            <ShieldCheck size={30} />
            <h3>{t('No OSV records returned')}</h3>
            <p>{t('Try an exact package name and version. No matching advisory was returned by the source.')}</p>
          </div>
        )}
        {results.length > 0 && (
          <div className="vuln-list">
            {results.map((vuln) => (
              <article className="vuln-card" key={vuln.id}>
                <div className="vuln-head">
                  <div>
                    <span className="vuln-id">{vuln.id}</span>
                    <h3>{vuln.summary || t('Security advisory')}</h3>
                  </div>
                  <ShieldAlert size={20} />
                </div>
                <p>{vuln.details || t('No detailed description provided.')}</p>
                {vuln.affected?.map((affected) => (
                  <div className="affected-range" key={affected.package?.name}>
                    <strong>
                      {affected.package?.ecosystem} · {affected.package?.name}
                    </strong>
                    {affected.ranges?.map((range) => (
                      <span key={range.type}>
                        {range.events
                          .map((event) =>
                            event.fixed
                              ? `fixed in ${event.fixed}`
                              : event.introduced
                                ? `introduced ${event.introduced}`
                                : ''
                          )
                          .filter(Boolean)
                          .join(' → ')}
                      </span>
                    ))}
                  </div>
                ))}
                <div className="vuln-footer">
                  <span>
                    {t('Severity:')} {vuln.affected?.[0]?.database_specific?.severity || t('Not provided by source')}
                  </span>
                  {vuln.references?.[0]?.url && (
                    <a href={vuln.references[0].url} target="_blank" rel="noreferrer">
                      {t('Original advisory')} <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
        {updatedAt && (
          <div className="data-attribution">
            <span>{t('Source: OSV.dev API')}</span>
            <span>
              {t('Last updated:')} {new Date(updatedAt).toLocaleString()}
            </span>
            <a href="https://google.github.io/osv.dev/api/" target="_blank" rel="noreferrer">
              {t('API docs')} <ExternalLink size={12} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
function SecretScanner() {
  const { t } = useLocale();
  const [content, setContent] = useState('');
  const [result, setResult] = useState<ReturnType<typeof scanSecrets> | null>(null);
  return (
    <div>
      <PageHeader
        eyebrow={t('Security center')}
        title={t('Secret pattern scanner')}
        description={t(
          'Scan content locally for common credential patterns. Nothing is uploaded and matches are not proof that a credential is live.'
        )}
      >
        <span className="source-badge">
          <LockKeyhole size={14} />
          {t('Local only')}
        </span>
      </PageHeader>
      <div className="tool-workspace">
        <div className="workspace-toolbar">
          <div className="workspace-status">
            <span className="status-dot" />
            {t('Browser-only scan')}
          </div>
          <button className="button button-primary button-small" onClick={() => setResult(scanSecrets(content))}>
            <ScanSearch size={14} />
            {t('Scan locally')}
          </button>
        </div>
        <Editor
          value={content}
          onChange={setContent}
          label={t('Paste source or configuration')}
          placeholder="AWS_ACCESS_KEY_ID=AKIA…"
        />
        {result && (
          <div className="scan-results">
            {result.length === 0 ? (
              <ResultNotice tone="success">
                <CheckCircle2 size={16} />
                {t('No common secret patterns found.')}
              </ResultNotice>
            ) : (
              result.map((finding, index) => (
                <div className="finding" key={`${finding.line}-${index}`}>
                  <span className={`severity severity-${finding.severity}`}>{finding.severity}</span>
                  <div>
                    <strong>{finding.type}</strong>
                    <p>
                      {t('Line')} {finding.line}: {finding.match}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <div className="privacy-callout">
        <LockKeyhole size={18} />
        <div>
          <strong>{t('Your content stays here.')}</strong>
          <p>{t('This scanner uses regular expressions in your browser. It does not send or store your code.')}</p>
        </div>
      </div>
    </div>
  );
}
function EnvValidator() {
  const { locale, t } = useLocale();
  const [content, setContent] = useState('API_URL=https://api.example.com\nAPI_TOKEN=secret-value\nINVALID LINE');
  const result = validateEnv(content);
  const output =
    locale === 'ar'
      ? `صالح: ${result.valid}\n\nالمتغيرات\n${result.variables.map((item) => `${item.key}=${item.sensitive ? '[تم إخفاء القيمة الحساسة]' : item.value}`).join('\n')}\n\n${result.errors.length ? `الأخطاء\n${result.errors.join('\n')}` : 'لم تُعثر على أخطاء صياغة.'}`
      : `Valid: ${result.valid}\n\nVariables\n${result.variables.map((item) => `${item.key}=${item.sensitive ? '[sensitive value hidden]' : item.value}`).join('\n')}\n\n${result.errors.length ? `Errors\n${result.errors.join('\n')}` : 'No syntax errors found.'}`;
  return (
    <div>
      <PageHeader
        eyebrow={t('Security center')}
        title={t('Environment file validator')}
        description={t('Check .env syntax, identify likely sensitive keys, and keep configuration review local.')}
      >
        <span className="source-badge">
          <LockKeyhole size={14} />
          {t('Local only')}
        </span>
      </PageHeader>
      <div className="tool-workspace">
        <Editor value={content} onChange={setContent} label={t('.env content')} />
        <Output value={output} />
      </div>
    </div>
  );
}
function HeadersInspector() {
  const { t } = useLocale();
  const [raw, setRaw] = useState("content-security-policy: default-src 'self'\nx-frame-options: DENY");
  const headers = Object.fromEntries(
    raw
      .split(/\r?\n/)
      .filter(Boolean)
      .map((line) => {
        const index = line.indexOf(':');
        return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
      })
  );
  const checks = analyzeSecurityHeaders(headers);
  return (
    <div>
      <PageHeader
        eyebrow={t('Security center')}
        title={t('Security headers inspector')}
        description={t(
          'Review a pasted response header set against common browser security headers. This tool does not fetch a site.'
        )}
      >
        <span className="source-badge">
          <FileCode2 size={14} />
          {t('Local review')}
        </span>
      </PageHeader>
      <div className="tool-workspace">
        <Editor value={raw} onChange={setRaw} label={t('Response headers')} />
        <div className="header-checks">
          {checks.map((check) => (
            <div className={`header-check ${check.present ? 'present' : 'missing'}`} key={check.name}>
              <span>{check.present ? <CheckCircle2 size={17} /> : <AlertTriangle size={17} />}</span>
              <div>
                <strong>{check.name}</strong>
                <p>{t(check.guidance)}</p>
              </div>
              <em>{t(check.present ? 'Present' : 'Missing')}</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
