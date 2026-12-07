import { useState } from 'react';
import { useLocale } from '../i18n';
import {
  AlertTriangle,
  Check,
  Clipboard,
  Clock3,
  Code2,
  Download,
  ExternalLink,
  Globe2,
  Loader2,
  Play,
  Send,
  Trash2,
  Upload
} from 'lucide-react';
import { PageHeader } from '../components/CodeWorkspace';
import { CopyButton } from '../components/CopyButton';
import { sendHttpRequest } from '../lib/api';
import { buildCurl, safeRemoteUrl } from '@codekit/core';

const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
const statusCodes: Record<string, string> = {
  '200': 'OK — The request succeeded.',
  '201': 'Created — A resource was created.',
  '204': 'No Content — The response has no body.',
  '301': 'Moved Permanently — The resource has a new URL.',
  '400': 'Bad Request — The request was malformed.',
  '401': 'Unauthorized — Authentication is required.',
  '403': 'Forbidden — The server denied access.',
  '404': 'Not Found — The resource does not exist.',
  '429': 'Too Many Requests — Rate limit exceeded.',
  '500': 'Internal Server Error — The server failed to handle the request.',
  '503': 'Service Unavailable — The service is temporarily unavailable.'
};

export function ApiStudioPage({ mode = 'api-client' }: { mode?: string }) {
  const { locale, t } = useLocale();
  const isStatus = mode === 'status-codes';
  const isCurl = mode === 'curl-generator';
  const isGraphql = mode === 'graphql-playground';
  const [url, setUrl] = useState(
    isGraphql ? 'https://api.github.com/graphql' : 'https://jsonplaceholder.typicode.com/posts/1'
  );
  const [method, setMethod] = useState('GET');
  const [headers, setHeaders] = useState('Accept: application/json');
  const [body, setBody] = useState(isGraphql ? '{\n  viewer { login }\n}' : '');
  const [response, setResponse] = useState<{
    status: number;
    statusText: string;
    headers: Record<string, string>;
    body: string;
    duration: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<Array<{ method: string; url: string; status: number; at: string }>>(() => {
    try {
      return JSON.parse(localStorage.getItem('codekit-request-history') || '[]');
    } catch {
      return [];
    }
  });
  const [collections, setCollections] = useState<
    Array<{ id: string; name: string; method: string; url: string; headers: string; body: string; createdAt: string }>
  >(() => {
    try {
      return JSON.parse(localStorage.getItem('codekit-collections') || '[]');
    } catch {
      return [];
    }
  });
  const [collectionName, setCollectionName] = useState(locale === 'ar' ? 'طلبي' : 'My request');
  const parsedHeaders = useMemoHeaders(headers);
  function saveCollection() {
    const next = [
      {
        id: crypto.randomUUID(),
        name: collectionName.trim() || (locale === 'ar' ? 'طلب بلا عنوان' : 'Untitled request'),
        method,
        url,
        headers,
        body,
        createdAt: new Date().toISOString()
      },
      ...collections
    ];
    setCollections(next);
    localStorage.setItem('codekit-collections', JSON.stringify(next));
  }
  function exportCollections() {
    const blob = new Blob([JSON.stringify({ version: 1, collections }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'codekit-api-collections.json';
    anchor.click();
    URL.revokeObjectURL(url);
  }
  function importCollections(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result)) as {
          collections?: Array<{
            id: string;
            name: string;
            method: string;
            url: string;
            headers: string;
            body: string;
            createdAt: string;
          }>;
        };
        if (Array.isArray(data.collections)) {
          const next = [...data.collections, ...collections];
          setCollections(next);
          localStorage.setItem('codekit-collections', JSON.stringify(next));
        }
      } catch {
        /* ignore invalid import */
      }
    };
    reader.readAsText(file);
  }
  async function send() {
    setLoading(true);
    setError('');
    setResponse(null);
    try {
      if (!/^https?:\/\//i.test(url)) throw new Error(t('Enter a valid http:// or https:// URL'));
      const safety = safeRemoteUrl(url);
      if (!safety.valid) throw new Error(safety.reason || t('The destination URL is not allowed'));
      const options: RequestInit = { method, headers: parsedHeaders };
      if (body.trim() && method !== 'GET' && method !== 'DELETE') options.body = body;
      const result = await sendHttpRequest(url, options);
      setResponse(result);
      const safeUrl = (() => {
        try {
          const parsed = new URL(url);
          return `${parsed.origin}${parsed.pathname}`;
        } catch {
          return url;
        }
      })();
      const next = [{ method, url: safeUrl, status: result.status, at: new Date().toISOString() }, ...history].slice(
        0,
        20
      );
      setHistory(next);
      localStorage.setItem('codekit-request-history', JSON.stringify(next));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('Request failed'));
    } finally {
      setLoading(false);
    }
  }
  const curl = buildCurl(url, method, parsedHeaders, body);
  return (
    <div>
      <PageHeader
        eyebrow={t('API Studio')}
        title={t(
          isStatus
            ? 'HTTP status codes'
            : isCurl
              ? 'cURL generator'
              : isGraphql
                ? 'GraphQL playground'
                : 'REST API client'
        )}
        description={t(
          isStatus
            ? 'A concise reference for common HTTP response status codes.'
            : 'Build, send, and inspect HTTP requests from your browser. Browser CORS rules still apply.'
        )}
      >
        <span className="source-badge">
          <span className="status-dot" />
          {t('Browser request')}
        </span>
      </PageHeader>
      {isStatus ? (
        <StatusCodes />
      ) : (
        <div className="api-workspace">
          <section className="request-builder">
            <div className="request-line">
              <select value={method} onChange={(event) => setMethod(event.target.value)}>
                {methods.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <input
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://api.example.com/resource"
              />
              <button className="button button-primary" onClick={() => void send()} disabled={loading}>
                {loading ? <Loader2 size={16} className="spin" /> : <Send size={16} />}
                {t('Send')}
              </button>
            </div>
            <div className="builder-grid">
              <label>
                <span>
                  {t('Headers')} <small>{t('one per line')}</small>
                </span>
                <textarea
                  value={headers}
                  onChange={(event) => setHeaders(event.target.value)}
                  rows={5}
                  spellCheck={false}
                />
              </label>
              <label>
                <span>
                  {t('Body')} <small>{t('JSON or form data')}</small>
                </span>
                <textarea
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  rows={5}
                  spellCheck={false}
                  placeholder={isGraphql ? '{ "query": "{ viewer { login } }" }' : '{ "example": true }'}
                />
              </label>
            </div>
            <div className="builder-footer">
              <span className="builder-warning">
                <AlertTriangle size={14} />
                {t('Sensitive headers are sent only to the destination you enter.')}
              </span>
              <CopyButton value={curl} label={t('Copy cURL')} />
            </div>
          </section>
          <section className="data-card collection-card">
            <div className="card-heading">
              <h3>{t('Local collections')}</h3>
              <span>
                {collections.length} {t('saved')}
              </span>
            </div>
            <div className="collection-toolbar">
              <input
                value={collectionName}
                onChange={(event) => setCollectionName(event.target.value)}
                placeholder={t('Request name')}
              />
              <button className="button button-secondary button-small" onClick={saveCollection}>
                {t('Save request')}
              </button>
              <button className="button button-quiet button-small" onClick={exportCollections}>
                <Download size={14} />
                {t('Export')}
              </button>
              <label className="button button-quiet button-small">
                <Upload size={14} />
                {t('Import')}
                <input type="file" accept="application/json" hidden onChange={importCollections} />
              </label>
            </div>
            {collections.length > 0 ? (
              <div className="saved-request-list">
                {collections.map((item) => (
                  <div key={item.id}>
                    <button
                      onClick={() => {
                        setMethod(item.method);
                        setUrl(item.url);
                        setHeaders(item.headers);
                        setBody(item.body);
                      }}
                    >
                      <b>{item.method}</b>
                      <span>{item.name}</span>
                      <small>{item.url}</small>
                    </button>
                    <button
                      className="icon-button"
                      onClick={() => {
                        const next = collections.filter((entry) => entry.id !== item.id);
                        setCollections(next);
                        localStorage.setItem('codekit-collections', JSON.stringify(next));
                      }}
                      aria-label={t('Delete saved request')}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-inline">{t('No saved requests yet.')}</div>
            )}
          </section>
          {error && (
            <div className="error-banner">
              <AlertTriangle size={17} />
              {error}
            </div>
          )}
          {loading && (
            <div className="loading-state">
              <Loader2 size={22} className="spin" />
              {t('Waiting for response…')}
            </div>
          )}
          {response && <ResponseViewer response={response} />}
          {history.length > 0 && (
            <div className="history-panel">
              <div className="card-heading">
                <h3>{t('Request history')}</h3>
                <button
                  className="icon-button"
                  onClick={() => {
                    setHistory([]);
                    localStorage.removeItem('codekit-request-history');
                  }}
                  aria-label={t('Clear history')}
                >
                  <Trash2 size={15} />
                </button>
              </div>
              {history.map((item, index) => (
                <div className="history-row" key={`${item.at}-${index}`}>
                  <span className={`status-code status-${Math.floor(item.status / 100)}xx`}>{item.status}</span>
                  <b>{item.method}</b>
                  <span>{item.url}</span>
                  <small>{new Date(item.at).toLocaleTimeString()}</small>
                </div>
              ))}
            </div>
          )}
          <div className="data-attribution">
            <span>
              <Globe2 size={13} />
              {t('Direct browser request · subject to CORS')}
            </span>
            <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS" target="_blank" rel="noreferrer">
              {t('CORS documentation')} <ExternalLink size={12} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
function useMemoHeaders(value: string) {
  const headers: Record<string, string> = {};
  value.split(/\r?\n/).forEach((line) => {
    const index = line.indexOf(':');
    if (index > 0) headers[line.slice(0, index).trim()] = line.slice(index + 1).trim();
  });
  return headers;
}
function ResponseViewer({
  response
}: {
  response: { status: number; statusText: string; headers: Record<string, string>; body: string; duration: number };
}) {
  const { t } = useLocale();
  let pretty = response.body;
  try {
    pretty = JSON.stringify(JSON.parse(response.body), null, 2);
  } catch {
    /* keep text */
  }
  return (
    <section className="response-viewer">
      <div className="response-head">
        <span className={`status-code status-${Math.floor(response.status / 100)}xx`}>
          {response.status} {response.statusText}
        </span>
        <span>
          <Clock3 size={14} />
          {response.duration} {t('ms')}
        </span>
        <span>
          {new Blob([response.body]).size} {t('bytes')}
        </span>
        <CopyButton value={pretty} />
      </div>
      <div className="response-tabs">
        <span className="active">{t('Body')}</span>
        <span>{t('Headers')}</span>
        <span>{t('Docs')}</span>
      </div>
      <pre className="response-body">{pretty}</pre>
      <details className="response-headers">
        <summary>{t('Response headers')}</summary>
        {Object.entries(response.headers).map(([key, value]) => (
          <div key={key}>
            <code>{key}</code>
            <span>{value}</span>
          </div>
        ))}
      </details>
    </section>
  );
}
function StatusCodes() {
  const { t } = useLocale();
  return (
    <div className="status-grid">
      {Object.entries(statusCodes).map(([code, description]) => (
        <div className="status-card" key={code}>
          <span className={`status-code status-${Math.floor(Number(code) / 100)}xx`}>{code}</span>
          <p>{t(description)}</p>
        </div>
      ))}
    </div>
  );
}
