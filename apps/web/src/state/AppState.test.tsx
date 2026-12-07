import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppStateProvider, useAppState } from './AppState';

function Harness() {
  const { favorites, toggleFavorite, exportData, importData } = useAppState();
  return (
    <div>
      <span data-testid="count">{favorites.length}</span>
      <button onClick={() => toggleFavorite('json-formatter')}>favorite</button>
      <button onClick={() => importData('{"favorites":["json-validator"],"recent":[]}')}>import</button>
      <textarea readOnly value={exportData()} />
    </div>
  );
}
describe('AppStateProvider', () => {
  it('stores favorites and imports portable data', () => {
    localStorage.clear();
    render(
      <AppStateProvider>
        <Harness />
      </AppStateProvider>
    );
    fireEvent.click(screen.getByText('favorite'));
    expect(screen.getByTestId('count')).toHaveTextContent('1');
    fireEvent.click(screen.getByText('import'));
    expect(screen.getByTestId('count')).toHaveTextContent('1');
    expect(JSON.parse((screen.getByRole('textbox') as HTMLTextAreaElement).value)).toEqual({
      version: 1,
      favorites: ['json-validator'],
      recent: []
    });
  });
});
