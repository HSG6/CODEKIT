import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ToolCard } from './ToolCard';
import { AppStateProvider } from '../state/AppState';
import { LocaleProvider } from '../i18n';
import { toolById } from '../data/tools';

describe('ToolCard', () => {
  it('renders localized tool information', () => {
    render(
      <MemoryRouter>
        <LocaleProvider>
          <AppStateProvider>
            <ToolCard tool={toolById.get('json-formatter')!} />
          </AppStateProvider>
        </LocaleProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'JSON Formatter' })).toBeInTheDocument();
    expect(screen.getByText(/Format and validate JSON/)).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/en/tools/json-formatter');
  });
});
