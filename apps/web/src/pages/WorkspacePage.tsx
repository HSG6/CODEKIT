import { useState } from 'react';
import { useLocale } from '../i18n';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, Check, Download, FilePlus2, FolderGit2, ListTodo, Save, Settings2, Upload } from 'lucide-react';
import { PageHeader, Output, Editor } from '../components/CodeWorkspace';
import { CopyButton } from '../components/CopyButton';
import { buildDockerCompose, buildGitignore } from '@codekit/core';

interface Snippet {
  id: string;
  title: string;
  language: string;
  code: string;
}
export function WorkspacePage() {
  const { t } = useLocale();
  const [params] = useSearchParams();
  const [snippets, setSnippets] = useState<Snippet[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('codekit-snippets') || '[]');
    } catch {
      return [];
    }
  });
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('typescript');
  const [code, setCode] = useState('');
  const [notes, setNotes] = useState(() => localStorage.getItem('codekit-notes') || '');
  const [tool, setTool] = useState(params.get('tool') === 'cron' ? 'cron' : 'snippets');
  function saveSnippets(next: Snippet[]) {
    setSnippets(next);
    localStorage.setItem('codekit-snippets', JSON.stringify(next));
  }
  function addSnippet() {
    if (!title.trim() || !code.trim()) return;
    saveSnippets([...snippets, { id: crypto.randomUUID(), title, language, code }]);
    setTitle('');
    setCode('');
  }
  function exportWorkspace() {
    const blob = new Blob([JSON.stringify({ version: 1, snippets, notes }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'codekit-workspace.json';
    anchor.click();
    URL.revokeObjectURL(url);
  }
  function importWorkspace(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result)) as { snippets?: Snippet[]; notes?: string };
        if (Array.isArray(data.snippets)) saveSnippets(data.snippets);
        if (typeof data.notes === 'string') {
          setNotes(data.notes);
          localStorage.setItem('codekit-notes', data.notes);
        }
      } catch {
        /* ignore invalid import */
      }
    };
    reader.readAsText(file);
  }
  return (
    <div>
      <PageHeader
        eyebrow={t('Project workspace')}
        title={t('Your local workspace')}
        description={t(
          'Keep snippets, notes, and project helpers on your device. Export a portable backup whenever you want.'
        )}
      >
        <span className="source-badge">
          <Save size={14} />
          {t('Local-first')}
        </span>
      </PageHeader>
      <div className="workspace-tabs">
        <button className={tool === 'snippets' ? 'active' : ''} onClick={() => setTool('snippets')}>
          <FilePlus2 size={15} />
          {t('Snippets')}
        </button>
        <button className={tool === 'notes' ? 'active' : ''} onClick={() => setTool('notes')}>
          <BookOpen size={15} />
          {t('Notes')}
        </button>
        <button className={tool === 'gitignore' ? 'active' : ''} onClick={() => setTool('gitignore')}>
          <FolderGit2 size={15} />
          {t('Gitignore')}
        </button>
        <button className={tool === 'compose' ? 'active' : ''} onClick={() => setTool('compose')}>
          <Settings2 size={15} />
          {t('Compose')}
        </button>
        <button className={tool === 'cron' ? 'active' : ''} onClick={() => setTool('cron')}>
          <ListTodo size={15} />
          {t('Cron')}
        </button>
        <button className={tool === 'backup' ? 'active' : ''} onClick={() => setTool('backup')}>
          <Download size={15} />
          {t('Backup')}
        </button>
      </div>
      {tool === 'snippets' && (
        <div className="workspace-columns">
          <section className="data-card">
            <div className="card-heading">
              <h3>{t('New snippet')}</h3>
              <FilePlus2 size={17} />
            </div>
            <input
              className="text-input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={t('Snippet title')}
            />
            <select className="text-input" value={language} onChange={(event) => setLanguage(event.target.value)}>
              <option>typescript</option>
              <option>javascript</option>
              <option>python</option>
              <option>bash</option>
              <option>sql</option>
              <option>json</option>
            </select>
            <Editor
              value={code}
              onChange={setCode}
              label={t('Code')}
              minHeight={180}
              placeholder={t('Paste a reusable snippet…')}
            />
            <button className="button button-primary" onClick={addSnippet}>
              <Save size={16} />
              {t('Save snippet')}
            </button>
          </section>
          <section className="data-card">
            <div className="card-heading">
              <h3>{t('Library')}</h3>
              <span>
                {snippets.length} {t('snippets')}
              </span>
            </div>
            {snippets.length ? (
              snippets.map((snippet) => (
                <div className="snippet-row" key={snippet.id}>
                  <div>
                    <strong>{snippet.title}</strong>
                    <span>{snippet.language}</span>
                    <pre>{snippet.code}</pre>
                  </div>
                  <CopyButton value={snippet.code} />
                  <button
                    className="icon-button"
                    onClick={() => saveSnippets(snippets.filter((item) => item.id !== snippet.id))}
                    aria-label={t('Delete snippet')}
                  >
                    ×
                  </button>
                </div>
              ))
            ) : (
              <div className="empty-inline">{t('No snippets saved yet.')}</div>
            )}
          </section>
        </div>
      )}
      {tool === 'notes' && (
        <div className="tool-workspace">
          <Editor
            value={notes}
            onChange={(value) => {
              setNotes(value);
              localStorage.setItem('codekit-notes', value);
            }}
            label={t('Developer notes')}
            minHeight={420}
            placeholder={t('Notes, decisions, snippets of context…')}
          />
        </div>
      )}
      {tool === 'gitignore' && <GitignoreTool />}
      {tool === 'compose' && <ComposeTool />}
      {tool === 'cron' && <CronTool />}
      {tool === 'backup' && (
        <div className="data-card backup-card">
          <h3>{t('Export and import')}</h3>
          <p>
            {t(
              'Your workspace data is stored in this browser. Export a JSON backup before changing devices or clearing site data.'
            )}
          </p>
          <div className="button-row">
            <button className="button button-primary" onClick={exportWorkspace}>
              <Download size={16} />
              {t('Export workspace')}
            </button>
            <label className="button button-secondary">
              <Upload size={16} />
              {t('Import workspace')}
              <input type="file" accept="application/json" hidden onChange={importWorkspace} />
            </label>
          </div>
          <small>{t('Snippets and notes only. No credentials are included.')}</small>
        </div>
      )}
    </div>
  );
}
function GitignoreTool() {
  const { t } = useLocale();
  const [language, setLanguage] = useState('node');
  const output = buildGitignore(language);
  return (
    <div className="tool-workspace">
      <div className="inline-controls">
        <label>
          <span>{t('Project type')}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="node">Node.js</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="rust">Rust</option>
            <option value="go">Go</option>
          </select>
        </label>
      </div>
      <Output value={output} label=".gitignore" />
    </div>
  );
}
function ComposeTool() {
  const { t } = useLocale();
  const [service, setService] = useState('app');
  const [image, setImage] = useState('nginx:alpine');
  const [port, setPort] = useState('8080');
  const output = buildDockerCompose(service, image, Number(port));
  return (
    <div className="tool-workspace">
      <div className="inline-controls">
        <label>
          <span>{t('Service')}</span>
          <input value={service} onChange={(event) => setService(event.target.value)} />
        </label>
        <label>
          <span>{t('Image')}</span>
          <input value={image} onChange={(event) => setImage(event.target.value)} />
        </label>
        <label>
          <span>{t('Port')}</span>
          <input type="number" value={port} onChange={(event) => setPort(event.target.value)} />
        </label>
      </div>
      <Output value={output} label="docker-compose.yml" />
    </div>
  );
}
function CronTool() {
  const { t } = useLocale();
  const [minute, setMinute] = useState('*/15');
  const [hour, setHour] = useState('*');
  const [day, setDay] = useState('*');
  const [weekday, setWeekday] = useState('*');
  const [month, setMonth] = useState('*');
  const expression = `${minute} ${hour} ${day} ${month} ${weekday}`;
  return (
    <div className="tool-workspace">
      <div className="inline-controls cron-controls">
        <label>
          <span>{t('Minute')}</span>
          <input value={minute} onChange={(event) => setMinute(event.target.value)} />
        </label>
        <label>
          <span>{t('Hour')}</span>
          <input value={hour} onChange={(event) => setHour(event.target.value)} />
        </label>
        <label>
          <span>{t('Day')}</span>
          <input value={day} onChange={(event) => setDay(event.target.value)} />
        </label>
        <label>
          <span>{t('Month')}</span>
          <input value={month} onChange={(event) => setMonth(event.target.value)} />
        </label>
        <label>
          <span>{t('Weekday')}</span>
          <input value={weekday} onChange={(event) => setWeekday(event.target.value)} />
        </label>
      </div>
      <Output value={expression} label={t('Five-field cron expression')} />
      <p className="hint">
        {t(
          'Five-field cron syntax is widely supported, but timezone and command behavior depend on the scheduler. Validate in the target environment.'
        )}
      </p>
    </div>
  );
}
