import { useState } from 'react';
import { useLocale } from '../i18n';
import { AlertTriangle, Brain, CheckCircle2, Loader2, Send, Sparkles } from 'lucide-react';
import { PageHeader, Editor } from '../components/CodeWorkspace';
import { CopyButton } from '../components/CopyButton';

export function AiLabPage({ mode = 'ai-code-explainer' }: { mode?: string }) {
  const { locale, t } = useLocale();
  const prompts: Record<string, string> =
    locale === 'ar'
      ? {
          'ai-code-explainer': 'اشرح هذا الكود بوضوح، واذكر الحالات الحدّية، ولا تخترع سلوكاً غير موجود.',
          'ai-code-review': 'راجع هذا الكود من حيث الصحة والأمان وقابلية الصيانة، وافصل الملاحظات عن الاقتراحات.',
          'ai-readme': 'اكتب README موجزاً يتضمن الإعداد والاستخدام والإعدادات.',
          'ai-commit-message': 'اكتب رسالة commit تقليدية للتغيير التالي.'
        }
      : {
          'ai-code-explainer': 'Explain this code clearly, mention edge cases, and do not invent behavior.',
          'ai-code-review':
            'Review this code for correctness, security, and maintainability. Separate observations from suggestions.',
          'ai-readme': 'Write a concise README with setup, usage, and configuration sections.',
          'ai-commit-message': 'Write a conventional commit message for the following change.'
        };
  const [input, setInput] = useState(
    mode === 'ai-readme'
      ? 'Project: CodeKit\nA local-first developer workspace with GitHub, npm, API, security, and design tools.'
      : 'const total = items.reduce((sum, item) => sum + item.price, 0);'
  );
  const [output, setOutput] = useState('');
  const [provider, setProvider] = useState('');
  const [model, setModel] = useState('');
  const [usage, setUsage] = useState<{ promptTokens?: number; completionTokens?: number; totalTokens?: number } | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  async function generate() {
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, prompt: prompts[mode], content: input })
      });
      const data = (await response.json()) as {
        output?: string;
        provider?: string;
        model?: string;
        usage?: { promptTokens?: number; completionTokens?: number; totalTokens?: number };
        error?: string;
      };
      if (!response.ok) throw new Error(data.error || `${t('AI request failed')} (${response.status})`);
      setOutput(data.output || '');
      setProvider(data.provider || t('Configured provider'));
      setModel(data.model || t('Unknown model'));
      setUsage(data.usage || null);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t('AI request failed'));
    } finally {
      setLoading(false);
    }
  }
  return (
    <div>
      <PageHeader
        eyebrow={t('AI developer lab')}
        title={t(
          mode === 'ai-code-review'
            ? 'AI code review'
            : mode === 'ai-readme'
              ? 'AI README generator'
              : mode === 'ai-commit-message'
                ? 'AI commit message generator'
                : 'AI code explainer'
        )}
        description={t(
          'Provider-independent assistance. The server reports the actual provider and model; without configuration this tool stays unavailable instead of inventing output.'
        )}
      >
        <span className="source-badge">
          <Brain size={14} />
          {t('Optional provider')}
        </span>
      </PageHeader>
      <div className="api-workspace">
        <div className="ai-notice">
          <Sparkles size={18} />
          <div>
            <strong>{t('AI is optional.')}</strong>
            <p>
              {t(
                'Configure a compatible provider on the server. Your content is sent only when you explicitly request a generation.'
              )}
            </p>
          </div>
        </div>
        <Editor value={input} onChange={setInput} label={t('Content to analyze')} minHeight={280} />
        <button className="button button-primary" onClick={() => void generate()} disabled={loading}>
          {loading ? <Loader2 size={16} className="spin" /> : <Send size={16} />}
          {t('Generate with AI')}
        </button>
        {error && (
          <div className="error-banner">
            <AlertTriangle size={17} />
            {error}
          </div>
        )}
        {output && (
          <section className="ai-output">
            <div className="response-head">
              <span className="provider-badge">
                <CheckCircle2 size={14} />
                {provider} · {model}
              </span>
              <CopyButton value={output} />
            </div>
            <pre>{output}</pre>
            {usage?.totalTokens && (
              <small className="data-note">
                {t('Reported token usage:')} {usage.totalTokens} {t('total')}
              </small>
            )}
          </section>
        )}
        <div className="data-attribution">
          <span>{t('AI response is generated output — review and test it before relying on it.')}</span>
        </div>
      </div>
    </div>
  );
}
