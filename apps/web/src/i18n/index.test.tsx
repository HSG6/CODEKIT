import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LocaleProvider, useLocale } from './index';

function Harness() {
  const { locale, setLocale, t } = useLocale();
  return (
    <div>
      <span>{locale}</span>
      <span>{t('allTools')}</span>
      <span>{t('Local-first')}</span>
      <button onClick={() => setLocale('ar')}>arabic</button>
    </div>
  );
}
describe('localization', () => {
  it('switches between English and Arabic and updates direction', () => {
    localStorage.clear();
    render(
      <LocaleProvider>
        <Harness />
      </LocaleProvider>
    );
    expect(screen.getByText('All Tools')).toBeInTheDocument();
    fireEvent.click(screen.getByText('arabic'));
    expect(screen.getByText('ar')).toBeInTheDocument();
    expect(screen.getByText('جميع الأدوات')).toBeInTheDocument();
    expect(screen.getByText('معالجة محلية أولاً')).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.documentElement.lang).toBe('ar');
  });
});
