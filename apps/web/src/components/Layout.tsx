import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Github, Menu, Moon, Search, X } from 'lucide-react';
import { useLocale } from '../i18n';
import { useAppState } from '../state/AppState';
import { CommandPalette } from './CommandPalette';
import { ToolGlyph } from './ToolCard';
import { useSeo } from './Seo';

const navItems = [
  { key: 'overview', path: '' },
  { key: 'allTools', path: '/tools' },
  { key: 'code', path: '/tools/json-formatter' },
  { key: 'github', path: '/github' },
  { key: 'packages', path: '/packages' },
  { key: 'apis', path: '/apis' },
  { key: 'security', path: '/security' },
  { key: 'design', path: '/design' },
  { key: 'ai', path: '/ai' },
  { key: 'extensions', path: '/extensions' },
  { key: 'workspace', path: '/workspace' },
  { key: 'openSource', path: '/open-source' }
] as const;

export function Layout() {
  const { locale, setLocale, t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [dark, setDark] = useState(localStorage.getItem('codekit-theme') === 'dark');
  const navigate = useNavigate();
  const location = useLocation();
  const { favorites, recent } = useAppState();
  const pagePath = location.pathname.split('/').slice(2).join('/');
  useSeo(
    pagePath.includes('tools/') ? t('Developer Tool') : 'CodeKit',
    pagePath.includes('tools/')
      ? t('A practical, privacy-first developer utility in the CodeKit workspace.')
      : t('Everything developers need. One powerful workspace for code, APIs, packages, GitHub, security, and design.'),
    pagePath,
    locale,
    !pagePath.startsWith('tools/')
  );
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('codekit-theme', dark ? 'dark' : 'light');
  }, [dark]);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const isPaletteShortcut =
        (event.metaKey || event.ctrlKey) && (event.code === 'KeyK' || event.key.toLowerCase() === 'k');
      if (isPaletteShortcut) {
        event.preventDefault();
        event.stopPropagation();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handler, true);
    return () => window.removeEventListener('keydown', handler, true);
  }, []);
  function switchLocale() {
    const next = locale === 'en' ? 'ar' : 'en';
    const segments = location.pathname.split('/');
    segments[1] = next;
    setLocale(next);
    navigate(`${segments.join('/')}${location.search}${location.hash}`, { replace: true });
  }
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <Link to={`/${locale}`}>
            <span className="brand-mark">
              <span />
            </span>
            <span>CodeKit</span>
          </Link>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label={t('Close navigation')}>
            <X size={18} />
          </button>
        </div>
        <div className="sidebar-label">{t('Workspace')}</div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              to={`/${locale}${item.path}`}
              end={item.path === ''}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span>{t(item.key)}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-label">{t('Your space')}</div>
        <Link className="nav-link" to={`/${locale}/favorites`}>
          <span>{t('favorites')}</span>
          <span className="nav-count">{favorites.length}</span>
        </Link>
        <Link className="nav-link" to={`/${locale}/activity`}>
          <span>{t('recent')}</span>
          <span className="nav-count">{recent.length}</span>
        </Link>
        <div className="sidebar-footer">
          <a href="https://github.com/HSG6/CodeKit" target="_blank" rel="noreferrer">
            <Github size={16} /> GitHub <ArrowUpRight size={13} />
          </a>
          <span>{t('Open source · v0.1')}</span>
        </div>
      </aside>
      {mobileOpen && (
        <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label={t('Close navigation')} />
      )}
      <div className="main-area">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            onClick={() => setMobileOpen(true)}
            aria-label={t('Open navigation')}
          >
            <Menu size={20} />
          </button>
          <button className="search-trigger" onClick={() => setPaletteOpen(true)}>
            <Search size={17} />
            <span>{t('search')}</span>
            <kbd>⌘ K</kbd>
          </button>
          <div className="topbar-actions">
            <button className="icon-button" onClick={switchLocale} title={t('Switch language: ع / EN')}>
              <span className={locale === 'ar' ? 'locale-active' : ''}>ع</span>
              <span className={locale === 'en' ? 'locale-active' : ''}>EN</span>
            </button>
            <button className="icon-button" onClick={() => setDark((value) => !value)} aria-label={t('Toggle theme')}>
              <Moon size={17} />
            </button>
            <Link className="button button-primary button-small" to={`/${locale}/tools`}>
              {t('allTools')}
            </Link>
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
        <footer className="site-footer">
          <div>
            <span className="brand-mark brand-mark-small">
              <span />
            </span>
            <strong>CodeKit</strong>
          </div>
          <p>{t('Everything developers need. One powerful workspace.')}</p>
          <div className="footer-links">
            <Link to={`/${locale}/about`}>{t('About')}</Link>
            <Link to={`/${locale}/docs`}>{t('Documentation')}</Link>
            <Link to={`/${locale}/privacy`}>{t('Privacy')}</Link>
            <a href="https://github.com/HSG6/CodeKit" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </footer>
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

export function Breadcrumbs({ current }: { current: string }) {
  const { locale, t } = useLocale();
  return (
    <nav className="breadcrumbs" aria-label={t('Breadcrumb')}>
      <Link to={`/${locale}`}>CodeKit</Link>
      <span>/</span>
      <span>{current}</span>
    </nav>
  );
}
export { ToolGlyph };
