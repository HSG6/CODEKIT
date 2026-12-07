import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { tools } from '../data/tools';

interface AppStateValue {
  favorites: string[];
  recent: string[];
  toggleFavorite: (id: string) => void;
  markRecent: (id: string) => void;
  clearRecent: () => void;
  exportData: () => string;
  importData: (value: string) => boolean;
}
const AppStateContext = createContext<AppStateValue | null>(null);

function readJson(key: string, fallback: string[]): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? 'null');
    return Array.isArray(parsed) ? parsed.filter((id) => tools.some((tool) => tool.id === id)) : fallback;
  } catch {
    return fallback;
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => readJson('codekit-favorites', []));
  const [recent, setRecent] = useState<string[]>(() => readJson('codekit-recent', []));
  useEffect(() => {
    localStorage.setItem('codekit-favorites', JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    localStorage.setItem('codekit-recent', JSON.stringify(recent));
  }, [recent]);
  const value = useMemo<AppStateValue>(
    () => ({
      favorites,
      recent,
      toggleFavorite: (id) =>
        setFavorites((items) => (items.includes(id) ? items.filter((item) => item !== id) : [...items, id])),
      markRecent: (id) => setRecent((items) => [id, ...items.filter((item) => item !== id)].slice(0, 12)),
      clearRecent: () => setRecent([]),
      exportData: () => JSON.stringify({ version: 1, favorites, recent }, null, 2),
      importData: (raw) => {
        try {
          const parsed = JSON.parse(raw) as { favorites?: unknown; recent?: unknown };
          if (!Array.isArray(parsed.favorites) || !Array.isArray(parsed.recent)) return false;
          setFavorites(parsed.favorites.filter((id): id is string => typeof id === 'string'));
          setRecent(parsed.recent.filter((id): id is string => typeof id === 'string'));
          return true;
        } catch {
          return false;
        }
      }
    }),
    [favorites, recent]
  );
  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}
export function useAppState() {
  const value = useContext(AppStateContext);
  if (!value) throw new Error('useAppState must be used inside AppStateProvider');
  return value;
}
