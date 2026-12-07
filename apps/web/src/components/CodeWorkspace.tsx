import { useState } from 'react';
import { CopyButton } from './CopyButton';
import { useLocale } from '../i18n';

export function Editor({
  value,
  onChange,
  label,
  placeholder,
  minHeight = 220
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  minHeight?: number;
}) {
  const { t } = useLocale();
  return (
    <label className="editor-field">
      <span className="field-label">{label ?? t('Input')}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder ?? t('Paste content here…')}
        spellCheck={false}
        style={{ minHeight }}
      />
    </label>
  );
}
export function Output({ value, label }: { value: string; label?: string }) {
  const { t } = useLocale();
  return (
    <div className="output-field">
      <div className="output-heading">
        <span className="field-label">{label ?? t('Output')}</span>
        <CopyButton value={value} />
      </div>
      <pre className="output-pre">{value || t('Your result will appear here.')}</pre>
    </div>
  );
}
export function ResultNotice({
  children,
  tone = 'info'
}: {
  children: React.ReactNode;
  tone?: 'info' | 'success' | 'danger';
}) {
  return <div className={`result-notice result-${tone}`}>{children}</div>;
}
export function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`panel ${className}`}>{children}</section>;
}
export function PageHeader({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="page-header">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}
export function Select({
  value,
  onChange,
  options,
  label
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  label?: string;
}) {
  return (
    <label className="select-field">
      <span className="field-label">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
export function useLocalState<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initial;
    } catch {
      return initial;
    }
  });
  function update(next: React.SetStateAction<T>) {
    setValue((current) => {
      const resolved = typeof next === 'function' ? (next as (value: T) => T)(current) : next;
      localStorage.setItem(key, JSON.stringify(resolved));
      return resolved;
    });
  }
  return [value, update];
}
