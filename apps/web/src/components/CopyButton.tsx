import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useLocale } from '../i18n';

export function CopyButton({ value, label }: { value: string; label?: string }) {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);
  const visibleLabel = label ?? t('Copy');
  async function copy() {
    await navigator.clipboard?.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }
  return (
    <button className="button button-quiet button-small" onClick={copy} type="button" aria-label={visibleLabel}>
      {copied ? <Check size={14} /> : <Copy size={14} />}
      <span>{copied ? t('Copied') : visibleLabel}</span>
    </button>
  );
}
