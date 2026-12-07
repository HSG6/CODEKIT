import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Code2,
  Copy,
  ExternalLink,
  FileCode2,
  Heart,
  Info,
  Play,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { toolById } from '../data/tools';
import { useLocale } from '../i18n';
import { useAppState } from '../state/AppState';
import { Editor, Output, PageHeader, ResultNotice } from '../components/CodeWorkspace';
import { CopyButton } from '../components/CopyButton';
import { useSeo } from '../components/Seo';
import {
  formatCss,
  formatHtml,
  formatJavaScript,
  formatJson,
  formatSql,
  formatToml,
  formatXml,
  formatYaml,
  minifyCss,
  minifyJavaScript,
  minifyJson,
  validateJson,
  countLines,
  codeStats,
  base64Encode,
  base64Decode,
  urlEncode,
  urlDecode,
  generateUuid,
  decodeJwt,
  timestampConverter,
  hashText,
  unifiedDiff,
  explainRegex,
  jsonToCsv,
  csvToJson,
  jsonPathGet,
  jsonPointerGet,
  applyMergePatch,
  jsonDiff,
  yamlToJson,
  jsonToYaml,
  xmlToJson,
  jsonToXml,
  tomlToJson,
  jsonToToml,
  htmlEntityEncode,
  htmlEntityDecode,
  buildQuery,
  parseQuery,
  base32Encode,
  base32Decode,
  hexEncode,
  hexDecode,
  base64UrlEncode,
  base64UrlDecode,
  unicodeEscape,
  unicodeUnescape,
  regexReplace,
  compareSemver,
  convertFileSize,
  formatDuration,
  passwordStrength,
  generateUlid,
  hmacSha256,
  crc32,
  slugify,
  markdownSlug,
  buildGitCommand,
  diffEnvironment,
  httpMethodInfo,
  mimeTypeLookup,
  spdxLicenseLookup,
  parseUserAgent,
  buildBookmarklet,
  parseDuration,
  jsonlToJson,
  jsonToJsonl,
  escapeJsonString,
  unescapeJsonString,
  numberToRoman,
  romanToNumber,
  validateLuhn,
  validateIsbn,
  validateIpv4,
  normalizeMacAddress,
  unixPermissionsToSymbolic,
  redactSensitiveText
} from '@codekit/core';

const GithubPage = lazy(() => import('./GithubPage').then((module) => ({ default: module.GithubPage })));
const PackagePage = lazy(() => import('./PackagesPage').then((module) => ({ default: module.PackagePage })));
const ApiStudioPage = lazy(() => import('./ApiStudioPage').then((module) => ({ default: module.ApiStudioPage })));
const SecurityPage = lazy(() => import('./SecurityPage').then((module) => ({ default: module.SecurityPage })));
const DesignPage = lazy(() => import('./DesignPage').then((module) => ({ default: module.DesignPage })));
const AiLabPage = lazy(() => import('./AiLabPage').then((module) => ({ default: module.AiLabPage })));
const ExtensionsPage = lazy(() => import('./ExtensionsPage').then((module) => ({ default: module.ExtensionsPage })));
const WorkspacePage = lazy(() => import('./WorkspacePage').then((module) => ({ default: module.WorkspacePage })));
const OpenSourcePage = lazy(() => import('./OpenSourcePage').then((module) => ({ default: module.OpenSourcePage })));

export function ToolPage() {
  const { toolId } = useParams();
  const tool = toolId ? toolById.get(toolId) : undefined;
  const { locale, t } = useLocale();
  const { markRecent, favorites, toggleFavorite } = useAppState();
  useSeo(
    tool ? (locale === 'ar' ? tool.nameAr : tool.name) : t('Tool not found'),
    tool ? (locale === 'ar' ? tool.descriptionAr : tool.description) : t('The requested CodeKit tool does not exist.'),
    `tools/${toolId ?? ''}`,
    locale
  );
  useEffect(() => {
    if (tool) markRecent(tool.id);
  }, [tool?.id]);
  if (!tool)
    return (
      <div className="empty-state large">
        <Code2 size={30} />
        <h1>{t('Tool not found')}</h1>
        <Link className="button button-primary" to={`/${locale}/tools`}>
          {t('Back to tools')}
        </Link>
      </div>
    );
  const isLocal =
    ['code', 'design', 'workspace', 'security'].includes(tool.category) &&
    !['github-profile-analyzer', 'npm-package-explorer', 'api-client', 'osv-scanner', 'color-palette'].includes(
      tool.id
    );
  if (
    [
      'github-profile-analyzer',
      'github-repository-analyzer',
      'github-search',
      'github-user-search',
      'github-contributors',
      'github-releases',
      'github-actions',
      'github-events'
    ].includes(tool.id)
  )
    return <GithubToolPage toolId={tool.id} />;
  if (
    ['npm-package-explorer', 'npm-package-search', 'npm-downloads', 'npm-dependencies', 'npm-license'].includes(tool.id)
  )
    return <PackageToolPage toolId={tool.id} />;
  if (['api-client', 'graphql-playground', 'curl-generator', 'status-codes'].includes(tool.id))
    return <ApiToolPage toolId={tool.id} />;
  if (
    ['osv-scanner', 'npm-vulnerability-scanner', 'secret-scanner', 'env-validator', 'headers-inspector'].includes(
      tool.id
    )
  )
    return <SecurityToolPage toolId={tool.id} />;
  if (['color-palette', 'contrast-checker', 'gradient-builder', 'svg-optimizer', 'svg-to-jsx'].includes(tool.id))
    return <DesignToolPage toolId={tool.id} />;
  if (['ai-code-explainer', 'ai-code-review', 'ai-readme', 'ai-commit-message'].includes(tool.id))
    return <AiToolPage toolId={tool.id} />;
  if (tool.category === 'extensions') return <ExtensionsPage />;
  if (tool.category === 'workspace') return <WorkspacePage />;
  if (tool.category === 'opensource') return <OpenSourcePage />;
  if (toolId === 'code-diff' || toolId === 'code-comparison') return <DiffToolPage toolId={toolId} />;
  if (toolId === 'regex-tester') return <RegexTesterPage />;
  return <LocalToolPage toolId={tool.id} isLocal={isLocal} />;
}

function LocalToolPage({ toolId, isLocal }: { toolId: string; isLocal: boolean }) {
  const tool = toolById.get(toolId)!;
  const { locale, t } = useLocale();
  const { favorites, toggleFavorite } = useAppState();
  const [input, setInput] = useState(defaultInput(toolId));
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [ran, setRan] = useState(false);
  const favorite = favorites.includes(toolId);
  function run() {
    setRan(true);
    setError('');
    try {
      const result = transform(toolId, input, locale);
      if (result instanceof Promise) {
        result
          .then((value) => setOutput(value))
          .catch((reason) => setError(reason instanceof Error ? reason.message : t('Operation failed')));
      } else setOutput(result);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('Invalid input'));
      setOutput('');
    }
  }
  useEffect(() => {
    if (toolId === 'uuid-generator') setOutput(generateUuid());
    if (toolId === 'markdown-editor' || toolId === 'markdown-previewer') setOutput('');
  }, [toolId]);
  const isUuid = toolId === 'uuid-generator';
  return (
    <div>
      <PageHeader
        eyebrow={t('Code intelligence')}
        title={locale === 'ar' ? tool.nameAr : tool.name}
        description={locale === 'ar' ? tool.descriptionAr : tool.description}
      >
        <button
          className={`button button-secondary ${favorite ? 'button-favorite' : ''}`}
          onClick={() => toggleFavorite(toolId)}
          type="button"
        >
          <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
          {t(favorite ? 'Saved' : 'Save')}
        </button>
      </PageHeader>
      <div className="tool-layout">
        <div className="tool-main">
          <div className="tool-workspace">
            <div className="workspace-toolbar">
              <div className="workspace-status">
                <span className="status-dot" />
                {t(isLocal ? 'Local processing' : 'Workspace tool')}
              </div>
              <div className="workspace-actions">
                <CopyButton value={output} />
                <button className="button button-primary button-small" onClick={run} disabled={isUuid}>
                  <Play size={14} />
                  {t('Run')}
                </button>
              </div>
            </div>
            <div className="editor-grid">
              <Editor value={input} onChange={setInput} label={t('Input')} />
              <Output value={output} label={t('Output')} />
            </div>
            {error && (
              <ResultNotice tone="danger">
                <Info size={16} />
                {error}
              </ResultNotice>
            )}
            {ran && !error && toolId === 'json-validator' && (
              <ResultNotice tone="success">
                <ShieldCheck size={16} />
                {t('JSON is valid.')}
              </ResultNotice>
            )}
          </div>
          <ToolGuide toolId={toolId} />
        </div>
        <aside className="tool-aside">
          <div className="aside-card">
            <span className="eyebrow">{t('Privacy')}</span>
            <div className="aside-feature">
              <ShieldCheck size={18} />
              <div>
                <strong>{t('Browser-only by default')}</strong>
                <p>{t('Your content is not sent to CodeKit servers.')}</p>
              </div>
            </div>
            <div className="aside-feature">
              <Clock3 size={18} />
              <div>
                <strong>{t('No account required')}</strong>
                <p>{t('Use this tool immediately and keep your flow.')}</p>
              </div>
            </div>
          </div>
          <div className="aside-card">
            <span className="eyebrow">{t('Related')}</span>
            <Link className="related-link" to={`/${locale}/tools`}>
              <Sparkles size={15} />
              {t('Explore all tools')}
              <ArrowRight size={14} />
            </Link>
            <a className="related-link" href="https://github.com/HSG6/CodeKit" target="_blank" rel="noreferrer">
              <Code2 size={15} />
              {t('View source')}
              <ExternalLink size={13} />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}

function RegexTesterPage() {
  const tool = toolById.get('regex-tester')!;
  const { locale, t } = useLocale();
  const [pattern, setPattern] = useState('\\b[A-Z][a-z]+\\b');
  const [flags, setFlags] = useState('gm');
  const [text, setText] = useState('CodeKit makes developer work faster. Every Tool stays useful.');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  function test() {
    try {
      const expression = new RegExp(pattern, flags);
      const matches = [...text.matchAll(expression)].map((match) => ({
        match: match[0],
        index: match.index ?? 0,
        groups: match.slice(1)
      }));
      setOutput(`${matches.length} match(es)\n\n${JSON.stringify(matches, null, 2)}`);
      setError('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('Invalid regular expression'));
      setOutput('');
    }
  }
  return (
    <div>
      <PageHeader
        eyebrow={t('Code intelligence')}
        title={locale === 'ar' ? tool.nameAr : tool.name}
        description={locale === 'ar' ? tool.descriptionAr : tool.description}
      >
        <button className="button button-primary" onClick={test}>
          {t('Test expression')}
        </button>
      </PageHeader>
      <div className="tool-workspace">
        <div className="regex-controls">
          <label>
            <span>{t('Expression')}</span>
            <input value={pattern} onChange={(event) => setPattern(event.target.value)} />
          </label>
          <label>
            <span>{t('Flags')}</span>
            <input value={flags} onChange={(event) => setFlags(event.target.value)} placeholder="gim" />
          </label>
        </div>
        <Editor value={text} onChange={setText} label={t('Test text')} minHeight={220} />
        <Output value={output} label={t('Matches')} />
        {error && <ResultNotice tone="danger">{error}</ResultNotice>}
      </div>
      <ToolGuide toolId="regex-tester" />
    </div>
  );
}

function DiffToolPage({ toolId }: { toolId: string }) {
  const tool = toolById.get(toolId)!;
  const { locale, t } = useLocale();
  const [original, setOriginal] = useState('const answer = 42;\nconsole.log(answer);');
  const [updated, setUpdated] = useState('const answer = 42;\nconsole.log(`The answer is ${answer}`);');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  function compare() {
    try {
      setOutput(unifiedDiff(original, updated));
      setError('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('Comparison failed'));
    }
  }
  return (
    <div>
      <PageHeader
        eyebrow={t('Code intelligence')}
        title={locale === 'ar' ? tool.nameAr : tool.name}
        description={locale === 'ar' ? tool.descriptionAr : tool.description}
      >
        <button className="button button-primary" onClick={compare}>
          {t('Compare versions')}
        </button>
      </PageHeader>
      <div className="tool-workspace">
        <div className="editor-grid">
          <Editor value={original} onChange={setOriginal} label={t('Original')} minHeight={320} />
          <Editor value={updated} onChange={setUpdated} label={t('Changed')} minHeight={320} />
        </div>
        <Output value={output} label={t('Unified diff')} />
        {error && <ResultNotice tone="danger">{error}</ResultNotice>}
      </div>
      <ToolGuide toolId={toolId} />
    </div>
  );
}

function defaultInput(id: string): string {
  if (id === 'json-formatter' || id === 'json-validator' || id === 'json-minifier')
    return '{"project":"CodeKit","private":true,"tools":42,"owner":{"name":"HSG6"}}';
  if (id === 'json-to-csv') return '[{"name":"CodeKit","stars":42},{"name":"API Studio","stars":18}]';
  if (id === 'csv-to-json') return 'name,language,stars\nCodeKit,TypeScript,42\nAPI Studio,TypeScript,18';
  if (id === 'json-path') return '{"user":{"profile":{"name":"HSG6"}}}';
  if (id === 'json-pointer') return '{"user":{"profile":{"name":"HSG6"}}}';
  if (id === 'json-merge-patch')
    return '{"target":{"name":"CodeKit","private":true},"patch":{"private":false,"stars":42}}';
  if (id === 'json-diff') return '{"before":{"name":"CodeKit","stars":40},"after":{"name":"CodeKit","stars":42}}';
  if (id === 'yaml-to-json') return 'project:\n  name: CodeKit\n  tools: 42\n  private: true';
  if (id === 'json-to-yaml') return '{"project":{"name":"CodeKit","tools":42,"private":true}}';
  if (id === 'xml-to-json') return '<project><name>CodeKit</name><tools>42</tools></project>';
  if (id === 'json-to-xml') return '{"project":{"name":"CodeKit","tools":42}}';
  if (id === 'toml-to-json') return '[project]\nname="CodeKit"\ntools=42';
  if (id === 'json-to-toml') return '{"project":{"name":"CodeKit","tools":42}}';
  if (id === 'html-entity-encoder' || id === 'html-entity-decoder')
    return '<CodeKit title="Developer workspace"> & more';
  if (id === 'url-query-builder') return '{"page":1,"tag":["tools","developer"],"active":true}';
  if (id === 'url-query-parser') return 'page=1&tag=tools&tag=developer&active=true';
  if (
    id === 'base32-encoder' ||
    id === 'hex-encoder' ||
    id === 'base64url-encoder' ||
    id === 'unicode-escape' ||
    id === 'crc32-generator' ||
    id === 'url-slug' ||
    id === 'markdown-slug' ||
    id === 'bookmarklet-builder'
  )
    return 'Everything developers need. One powerful workspace.';
  if (id === 'base32-decoder') return 'S4UOBP5PEVC45NBSY2KPY3I=';
  if (id === 'hex-decoder') return '436f64654B6974';
  if (id === 'base64url-decoder') return 'RXZlcnl0aGluZyBkZXZlbG9wZXJzIG5lZWQuIE9uZSBwb3dlcmZ1bCB3b3Jrc3BhY2Uu';
  if (id === 'unicode-unescape') return '\\u0043\\u006f\\u0064\\u0065\\u004b\\u0069\\u0074';
  if (id === 'regex-replace') return '{"pattern":"foo","input":"foo bar foo","replacement":"code"}';
  if (id === 'semver-compare') return '{"left":"2.1.0","right":"2.0.9"}';
  if (id === 'file-size-converter') return '1572864';
  if (id === 'duration-formatter') return '5400000';
  if (id === 'password-strength') return 'CorrectHorseBatteryStaple!42';
  if (id === 'hmac-sha256') return '{"key":"local-secret","message":"CodeKit"}';
  if (id === 'git-command-builder') return '{"action":"commit","options":{"message":"feat: add developer workspace"}}';
  if (id === 'environment-diff')
    return '{"before":"API_URL=https://one.example\\nTOKEN=old","after":"API_URL=https://two.example\\nTOKEN=new\\nDEBUG=true"}';
  if (id === 'http-method-reference') return 'PATCH';
  if (id === 'mime-type-reference') return 'webp';
  if (id === 'spdx-license-reference') return 'Apache-2.0';
  if (id === 'user-agent-parser')
    return 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
  if (id === 'duration-parser') return '1h 30m 15s';
  if (id === 'jsonl-to-json') return '{"id":1,"name":"CodeKit"}\n{"id":2,"name":"API Studio"}';
  if (id === 'json-to-jsonl') return '[{"id":1,"name":"CodeKit"},{"id":2,"name":"API Studio"}]';
  if (id === 'json-string-escaper') return 'CodeKit "tools"\nNext line';
  if (id === 'json-string-unescaper') return 'CodeKit \\"tools\\"\\nNext line';
  if (id === 'roman-numeral-converter') return '1994';
  if (id === 'luhn-validator') return '4111 1111 1111 1111';
  if (id === 'isbn-validator') return '978-0-306-40615-7';
  if (id === 'ipv4-validator') return '192.168.1.10';
  if (id === 'mac-address-normalizer') return '00-1a-2b-3c-4d-5e';
  if (id === 'unix-permissions-converter') return '754';
  if (id === 'text-redactor') return 'Authorization: Bearer abc.def\nAPI_KEY=secret-value\nEmail: dev@example.com';
  if (id === 'xml-formatter')
    return '<project><name>CodeKit</name><features><feature>Fast</feature><feature>Private</feature></features></project>';
  if (id === 'yaml-formatter') return 'project:\n  name: CodeKit\n  tools: 42\n  owner:\n    name: HSG6';
  if (id === 'toml-formatter') return '[project]\nname="CodeKit"\ntools=42';
  if (id === 'html-formatter') return '<main><section><h1>CodeKit</h1><p>Developer workspace</p></section></main>';
  if (id.includes('css')) return '.card {\n  color: #245C49;\n  padding: 16px;\n}';
  if (id.includes('javascript') || id.includes('typescript'))
    return 'const tools = 42;\nfunction greet(name) {\n  return `Hello ${name}`;\n}';
  if (id === 'sql-formatter')
    return 'select users.id, users.name from users where users.active = true order by users.created_at desc limit 20';
  if (id === 'hash-generator') return 'CodeKit';
  if (id === 'base64-decoder') return 'SGVsbG8sIENvZGVLaXQ=';
  if (id === 'url-decoder') return 'Everything%20developers%20need';
  if (id === 'jwt-decoder' || id === 'jwt-inspector')
    return 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMiLCJuYW1lIjoiQ29kZUtpdCIsImlhdCI6MTUxNjIzOTAyMn0.signature';
  if (id === 'timestamp-converter') return String(Math.floor(Date.now() / 1000));
  if (id === 'regex-tester' || id === 'regex-explainer') return '\\b[A-Z][a-z]+\\b';
  if (id === 'code-diff' || id === 'code-comparison') return 'const answer = 42;\nconsole.log(answer);';
  if (id.includes('markdown'))
    return '# Hello from CodeKit\n\nA **developer workspace** with real tools.\n\n- Local-first\n- Open source';
  return '';
}

function transform(id: string, input: string, locale: 'en' | 'ar'): string | Promise<string> {
  const tr = (english: string, arabic: string) => (locale === 'ar' ? arabic : english);
  if (id === 'json-formatter') return formatJson(input);
  if (id === 'json-minifier') return minifyJson(input);
  if (id === 'json-validator') {
    const result = validateJson(input);
    return result.valid
      ? `${tr('Valid JSON', 'JSON صالح')}\n${tr('Top-level entries:', 'العناصر في المستوى الأعلى:')} ${result.count}`
      : (result.error ?? tr('Invalid JSON', 'JSON غير صالح'));
  }
  if (id === 'xml-formatter') return formatXml(input);
  if (id === 'yaml-formatter') return formatYaml(input);
  if (id === 'toml-formatter') return formatToml(input);
  if (id === 'html-formatter') return formatHtml(input);
  if (id === 'css-formatter') return formatCss(input);
  if (id === 'css-minifier') return minifyCss(input);
  if (id === 'javascript-formatter' || id === 'typescript-formatter') return formatJavaScript(input);
  if (id === 'javascript-minifier') return minifyJavaScript(input);
  if (id === 'sql-formatter') return formatSql(input);
  if (id === 'line-counter') {
    const result = countLines(input);
    return `${tr('Total lines:', 'إجمالي الأسطر:')} ${result.total}\n${tr('Non-empty lines:', 'الأسطر غير الفارغة:')} ${result.nonEmpty}\n${tr('Characters:', 'الأحرف:')} ${result.characters}\n${tr('Words:', 'الكلمات:')} ${result.words}`;
  }
  if (id === 'code-statistics') {
    const result = codeStats(input);
    return `${tr('Lines:', 'الأسطر:')} ${result.lines}\n${tr('Characters:', 'الأحرف:')} ${result.characters}\n${tr('Words:', 'الكلمات:')} ${result.words}\n${tr('Bytes:', 'البايتات:')} ${result.bytes}\n${tr('Estimated reading time:', 'الوقت المقترح للقراءة:')} ${result.readingMinutes} ${tr('min', 'دقيقة')}`;
  }
  if (id === 'hash-generator')
    return Promise.all(
      ['SHA-1', 'SHA-256', 'SHA-512'].map(
        async (algorithm) => `${algorithm}: ${await hashText(input, algorithm as 'SHA-1')}`
      )
    ).then((lines) => lines.join('\n'));
  if (id === 'base64-encoder') return base64Encode(input);
  if (id === 'base64-decoder') return base64Decode(input);
  if (id === 'url-encoder') return urlEncode(input);
  if (id === 'url-decoder') return urlDecode(input);
  if (id === 'uuid-generator') return generateUuid();
  if (id === 'jwt-decoder' || id === 'jwt-inspector') {
    const result = decodeJwt(input);
    return `${JSON.stringify({ header: result.header, payload: result.payload }, null, 2)}\n\n${tr('Signature:', 'التوقيع:')} ${result.signature}\n${tr('Signature verification: NOT performed', 'التحقق من التوقيع: لم يُجرَ')}`;
  }
  if (id === 'timestamp-converter') {
    const result = timestampConverter(input);
    return result
      ? `ISO: ${result.iso}\nUTC: ${result.utc}\n${tr('Local:', 'المحلي:')} ${result.local}\n${tr('Unix seconds:', 'ثواني Unix:')} ${result.epochSeconds}`
      : tr('Invalid timestamp or date', 'الطابع الزمني أو التاريخ غير صالح');
  }
  if (id === 'regex-explainer') return explainRegex(input);
  if (id === 'regex-tester') {
    try {
      const pattern = new RegExp(input, 'gm');
      const matches = [...input.matchAll(pattern)].map((match) => ({
        match: match[0],
        index: match.index ?? 0,
        groups: match.slice(1)
      }));
      return `${matches.length} ${tr('match(es)', 'نتيجة مطابقة')}\n\n${JSON.stringify(matches, null, 2)}`;
    } catch (reason) {
      throw new Error(
        reason instanceof Error ? reason.message : tr('Invalid regular expression', 'التعبير النمطي غير صالح')
      );
    }
  }
  if (id === 'code-diff' || id === 'code-comparison')
    return `${tr('Text comparison', 'مقارنة النص')}\n\n${tr('Lines:', 'الأسطر:')} ${countLines(input).total}\n${tr('Characters:', 'الأحرف:')} ${countLines(input).characters}\n\n${tr('Use the split comparison workspace for line-level changes.', 'استخدم مساحة المقارنة المجزأة لعرض التغييرات سطراً بسطر.')}`;
  if (id.includes('markdown')) return renderMarkdownPreview(input);
  if (id === 'json-to-csv') return jsonToCsv(JSON.parse(input));
  if (id === 'csv-to-json') return JSON.stringify(csvToJson(input), null, 2);
  if (id === 'json-path') return JSON.stringify(jsonPathGet(JSON.parse(input), '$.user.profile.name'), null, 2);
  if (id === 'json-pointer') return JSON.stringify(jsonPointerGet(JSON.parse(input), '/user/profile/name'), null, 2);
  if (id === 'json-merge-patch') {
    const inputValue = JSON.parse(input) as { target: unknown; patch: unknown };
    return JSON.stringify(applyMergePatch(inputValue.target, inputValue.patch), null, 2);
  }
  if (id === 'json-diff') {
    const inputValue = JSON.parse(input) as { before: unknown; after: unknown };
    return JSON.stringify(jsonDiff(inputValue.before, inputValue.after), null, 2);
  }
  if (id === 'yaml-to-json') return JSON.stringify(yamlToJson(input), null, 2);
  if (id === 'json-to-yaml') return jsonToYaml(JSON.parse(input));
  if (id === 'xml-to-json') return JSON.stringify(xmlToJson(input), null, 2);
  if (id === 'json-to-xml') return jsonToXml(JSON.parse(input));
  if (id === 'toml-to-json') return JSON.stringify(tomlToJson(input), null, 2);
  if (id === 'json-to-toml') return jsonToToml(JSON.parse(input));
  if (id === 'html-entity-encoder') return htmlEntityEncode(input);
  if (id === 'html-entity-decoder') return htmlEntityDecode(input);
  if (id === 'url-query-builder') return buildQuery(JSON.parse(input));
  if (id === 'url-query-parser') return JSON.stringify(parseQuery(input), null, 2);
  if (id === 'base32-encoder') return base32Encode(input);
  if (id === 'base32-decoder') return base32Decode(input);
  if (id === 'hex-encoder') return hexEncode(input);
  if (id === 'hex-decoder') return hexDecode(input);
  if (id === 'base64url-encoder') return base64UrlEncode(input);
  if (id === 'base64url-decoder') return base64UrlDecode(input);
  if (id === 'unicode-escape') return unicodeEscape(input);
  if (id === 'unicode-unescape') return unicodeUnescape(input);
  if (id === 'regex-replace') {
    const value = JSON.parse(input) as { pattern: string; input: string; replacement: string };
    return regexReplace(value.pattern, value.input, value.replacement);
  }
  if (id === 'semver-compare') {
    const value = JSON.parse(input) as { left: string; right: string };
    const comparison = compareSemver(value.left, value.right);
    return `${value.left} vs ${value.right}\n${tr('Result:', 'النتيجة:')} ${comparison === 0 ? tr('equal', 'متساويان') : comparison < 0 ? tr('left is older', 'النسخة اليسرى أقدم') : tr('left is newer', 'النسخة اليسرى أحدث')}`;
  }
  if (id === 'file-size-converter') {
    const bytes = Number(input);
    return ['bytes', 'kb', 'mb', 'gb', 'tb']
      .map((unit) => `${unit.toUpperCase()}: ${convertFileSize(bytes, unit as 'bytes' | 'kb' | 'mb' | 'gb' | 'tb')}`)
      .join('\n');
  }
  if (id === 'duration-formatter') return formatDuration(Number(input));
  if (id === 'password-strength') {
    const result = passwordStrength(input);
    return `${tr('Score:', 'التقييم:')} ${result.score}/4\n${tr('Estimated entropy:', 'الإنتروبيا التقديرية:')} ${result.entropyBits} ${tr('bits', 'بت')}\n\n${tr('Issues', 'المشكلات')}\n${result.issues.join('\n') || tr('None detected', 'لم تُكتشف مشكلات')}\n\n${tr('Suggestions', 'الاقتراحات')}\n${result.suggestions.join('\n')}`;
  }
  if (id === 'ulid-generator') return generateUlid();
  if (id === 'hmac-sha256') {
    const value = JSON.parse(input) as { key: string; message: string };
    return hmacSha256(value.key, value.message);
  }
  if (id === 'crc32-generator') return crc32(input);
  if (id === 'url-slug') return slugify(input);
  if (id === 'markdown-slug') return markdownSlug(input);
  if (id === 'git-command-builder') {
    const value = JSON.parse(input) as {
      action: 'clone' | 'commit' | 'branch' | 'merge' | 'tag';
      options?: Record<string, string | boolean>;
    };
    return buildGitCommand(value.action, value.options ?? {});
  }
  if (id === 'environment-diff') {
    const value = JSON.parse(input) as { before: string; after: string };
    return diffEnvironment(value.before, value.after)
      .map(
        (change) =>
          `${change.status.toUpperCase()} ${change.key}${change.before !== undefined ? ` = ${change.before}` : ''}${change.after !== undefined ? ` -> ${change.after}` : ''}`
      )
      .join('\n');
  }
  if (id === 'http-method-reference') return JSON.stringify(httpMethodInfo(input), null, 2);
  if (id === 'mime-type-reference') return mimeTypeLookup(input.trim());
  if (id === 'spdx-license-reference') return JSON.stringify(spdxLicenseLookup(input.trim()), null, 2);
  if (id === 'user-agent-parser') return JSON.stringify(parseUserAgent(input), null, 2);
  if (id === 'bookmarklet-builder') return buildBookmarklet(input);
  if (id === 'duration-parser') return `${parseDuration(input)} ${tr('milliseconds', 'مللي ثانية')}`;
  if (id === 'jsonl-to-json') return JSON.stringify(jsonlToJson(input), null, 2);
  if (id === 'json-to-jsonl') return jsonToJsonl(JSON.parse(input));
  if (id === 'json-string-escaper') return escapeJsonString(input);
  if (id === 'json-string-unescaper') return unescapeJsonString(input);
  if (id === 'roman-numeral-converter') {
    const numeric = Number(input.trim());
    if (Number.isInteger(numeric) && numeric > 0)
      return `${tr('Roman:', 'روماني:')} ${numberToRoman(numeric)}\n${tr('Arabic:', 'عربي:')} ${numeric}`;
    const value = romanToNumber(input);
    return `${tr('Roman:', 'روماني:')} ${input.trim().toUpperCase()}\n${tr('Arabic:', 'عربي:')} ${value}`;
  }
  if (id === 'luhn-validator') {
    const result = validateLuhn(input);
    return `${tr('Valid:', 'صالح:')} ${result.valid}\n${tr('Digits:', 'الأرقام:')} ${result.digits}\n${tr('Checksum total:', 'مجموع التحقق:')} ${result.checksum}\n${tr('Note: validity confirms the checksum, not the identity or authenticity of the number.', 'ملاحظة: الصلاحية تؤكد مجموع التحقق فقط، لا هوية الرقم أو أصالته.')}`;
  }
  if (id === 'isbn-validator') {
    const result = validateIsbn(input);
    return `${tr('Valid:', 'صالح:')} ${result.valid}\n${tr('Format:', 'الصيغة:')} ${result.format}\n${tr('Normalized:', 'مُطبّع:')} ${result.isbn}`;
  }
  if (id === 'ipv4-validator') {
    const result = validateIpv4(input);
    return `${tr('Valid:', 'صالح:')} ${result.valid}\n${tr('Normalized:', 'مُطبّع:')} ${result.normalized || '—'}`;
  }
  if (id === 'mac-address-normalizer') {
    const result = normalizeMacAddress(input);
    return `${tr('Valid:', 'صالح:')} ${result.valid}\n${tr('Normalized:', 'مُطبّع:')} ${result.normalized || '—'}`;
  }
  if (id === 'unix-permissions-converter') {
    const result = unixPermissionsToSymbolic(input);
    return `${tr('Octal:', 'ثماني:')} ${result.octal}\n${tr('Symbolic:', 'رمزي:')} ${result.symbolic}\n${tr('Command:', 'الأمر:')} ${result.command}`;
  }
  if (id === 'text-redactor') {
    const result = redactSensitiveText(input);
    return `${tr('Redacted values:', 'القيم المنقّاة:')} ${result.count}\n\n${result.text}\n\n${tr('Categories:', 'الفئات:')} ${
      Object.keys(result.categories).length
        ? Object.entries(result.categories)
            .map(([key, value]) => `${key}: ${value}`)
            .join(', ')
        : tr('none', 'لا شيء')
    }`;
  }
  return input;
}

function renderMarkdownPreview(input: string): string {
  return input
    .split(/\r?\n/)
    .map((line) =>
      line.startsWith('# ') ? line.slice(2) : line.replace(/\*\*(.*?)\*\*/g, '$1').replace(/^[-*] /, '• ')
    )
    .join('\n');
}

function ToolGuide({ toolId }: { toolId: string }) {
  const tool = toolById.get(toolId)!;
  const { locale, t } = useLocale();
  const steps = [
    t('Paste your content in the input panel.'),
    t('Run the operation — it runs locally in your browser.'),
    t('Copy the result or continue working with it.')
  ];
  return (
    <section className="tool-guide">
      <span className="eyebrow">{t('How it works')}</span>
      <h2>{locale === 'ar' ? tool.nameAr : tool.name}</h2>
      <p>{locale === 'ar' ? tool.descriptionAr : tool.description}</p>
      <div className="guide-grid">
        {steps.map((step, index) => (
          <div key={step}>
            <span>{index + 1}</span>
            <p>{step}</p>
          </div>
        ))}
      </div>
      <div className="tool-faq">
        <h3>{t('Limitations & privacy')}</h3>
        <p>
          {t(
            'This utility performs a deterministic text transformation. It does not execute the supplied code. Content stays in this browser unless an action explicitly says otherwise.'
          )}
        </p>
      </div>
    </section>
  );
}

function ToolLoading() {
  const { t } = useLocale();
  return (
    <div className="loading-state" aria-busy="true">
      <span className="status-dot" />
      {t('Loading tool…')}
    </div>
  );
}
function GithubToolPage({ toolId }: { toolId: string }) {
  return (
    <Suspense fallback={<ToolLoading />}>
      <GithubPage mode={toolId} />
    </Suspense>
  );
}
function PackageToolPage({ toolId }: { toolId: string }) {
  return (
    <Suspense fallback={<ToolLoading />}>
      <PackagePage mode={toolId} />
    </Suspense>
  );
}
function ApiToolPage({ toolId }: { toolId: string }) {
  return (
    <Suspense fallback={<ToolLoading />}>
      <ApiStudioPage mode={toolId} />
    </Suspense>
  );
}
function SecurityToolPage({ toolId }: { toolId: string }) {
  return (
    <Suspense fallback={<ToolLoading />}>
      <SecurityPage mode={toolId} />
    </Suspense>
  );
}
function DesignToolPage({ toolId }: { toolId: string }) {
  return (
    <Suspense fallback={<ToolLoading />}>
      <DesignPage mode={toolId} />
    </Suspense>
  );
}
function AiToolPage({ toolId }: { toolId: string }) {
  return (
    <Suspense fallback={<ToolLoading />}>
      <AiLabPage mode={toolId} />
    </Suspense>
  );
}
