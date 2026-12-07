import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Command, Search } from 'lucide-react';
import { tools } from '../data/tools';
import { useLocale } from '../i18n';

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { locale, t } = useLocale();
  const results = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    if (!normalized) return tools.slice(0, 9);
    return tools
      .filter((tool) =>
        [tool.name, tool.nameAr, tool.description, tool.descriptionAr, ...tool.tags]
          .join(' ')
          .toLowerCase()
          .includes(normalized)
      )
      .slice(0, 12);
  }, [query]);
  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActive((value) => Math.min(results.length - 1, value + 1));
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActive((value) => Math.max(0, value - 1));
      }
      if (event.key === 'Enter' && results[active]) {
        event.preventDefault();
        navigate(`/${locale}${results[active].route}`);
        onClose();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, results, active, navigate, locale, onClose]);
  if (!open) return null;
  return (
    <div
      className="palette-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="command-palette" role="dialog" aria-modal="true" aria-label={t('Command palette')}>
        <div className="palette-search">
          <Search size={19} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder={t('Search all tools and pages…')}
          />
          <kbd>ESC</kbd>
        </div>
        <div className="palette-results">
          {results.length ? (
            results.map((tool, index) => (
              <button
                key={tool.id}
                className={`palette-item ${index === active ? 'active' : ''}`}
                onMouseEnter={() => setActive(index)}
                onClick={() => {
                  navigate(`/${locale}${tool.route}`);
                  onClose();
                }}
              >
                <span className="palette-icon">
                  <Command size={16} />
                </span>
                <span>
                  <strong>{locale === 'ar' ? tool.nameAr : tool.name}</strong>
                  <small>{locale === 'ar' ? tool.descriptionAr : tool.description}</small>
                </span>
                <ArrowRight size={15} />
              </button>
            ))
          ) : (
            <div className="empty-state">
              <Search size={22} />
              <p>{t('No matching tools')}</p>
              <span>{t('Try a different keyword.')}</span>
            </div>
          )}
        </div>
        <div className="palette-footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {t('Navigate')}
          </span>
          <span>
            <kbd>↵</kbd> {t('Open')}
          </span>
          <span>
            <kbd>ESC</kbd> {t('Close')}
          </span>
        </div>
      </div>
    </div>
  );
}
