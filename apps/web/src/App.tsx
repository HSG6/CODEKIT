import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useLocale } from './i18n';
import { HomePage } from './pages/HomePage';
import { ToolsPage } from './pages/ToolsPage';

const DashboardPage = lazy(() => import('./pages/DashboardPage').then((module) => ({ default: module.DashboardPage })));
const ToolPage = lazy(() => import('./pages/ToolPage').then((module) => ({ default: module.ToolPage })));
const GithubPage = lazy(() => import('./pages/GithubPage').then((module) => ({ default: module.GithubPage })));
const PackagePage = lazy(() => import('./pages/PackagesPage').then((module) => ({ default: module.PackagePage })));
const ApiStudioPage = lazy(() => import('./pages/ApiStudioPage').then((module) => ({ default: module.ApiStudioPage })));
const SecurityPage = lazy(() => import('./pages/SecurityPage').then((module) => ({ default: module.SecurityPage })));
const DesignPage = lazy(() => import('./pages/DesignPage').then((module) => ({ default: module.DesignPage })));
const AiLabPage = lazy(() => import('./pages/AiLabPage').then((module) => ({ default: module.AiLabPage })));
const ExtensionsPage = lazy(() =>
  import('./pages/ExtensionsPage').then((module) => ({ default: module.ExtensionsPage }))
);
const WorkspacePage = lazy(() => import('./pages/WorkspacePage').then((module) => ({ default: module.WorkspacePage })));
const OpenSourcePage = lazy(() =>
  import('./pages/OpenSourcePage').then((module) => ({ default: module.OpenSourcePage }))
);
const DocsPage = lazy(() => import('./pages/StaticPages').then((module) => ({ default: module.DocsPage })));
const StaticPage = lazy(() => import('./pages/StaticPages').then((module) => ({ default: module.StaticPage })));

function LocaleSync() {
  const { locale } = useParams();
  const { setLocale } = useLocale();
  useEffect(() => {
    if (locale === 'ar' || locale === 'en') setLocale(locale);
  }, [locale, setLocale]);
  return null;
}
function PageLoader() {
  const { t } = useLocale();
  return (
    <div className="loading-state" aria-busy="true">
      <span className="status-dot" />
      {t('Loading workspace…')}
    </div>
  );
}
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route
        path="/:locale"
        element={
          <>
            <LocaleSync />
            <Layout />
          </>
        }
      >
        <Route index element={<HomePage />} />
        <Route
          path="dashboard"
          element={
            <Suspense fallback={<PageLoader />}>
              <DashboardPage />
            </Suspense>
          }
        />
        <Route path="tools" element={<ToolsPage />} />
        <Route
          path="tools/:toolId"
          element={
            <Suspense fallback={<PageLoader />}>
              <ToolPage />
            </Suspense>
          }
        />
        <Route
          path="github"
          element={
            <Suspense fallback={<PageLoader />}>
              <GithubPage />
            </Suspense>
          }
        />
        <Route
          path="packages"
          element={
            <Suspense fallback={<PageLoader />}>
              <PackagePage />
            </Suspense>
          }
        />
        <Route
          path="apis"
          element={
            <Suspense fallback={<PageLoader />}>
              <ApiStudioPage />
            </Suspense>
          }
        />
        <Route
          path="security"
          element={
            <Suspense fallback={<PageLoader />}>
              <SecurityPage />
            </Suspense>
          }
        />
        <Route
          path="design"
          element={
            <Suspense fallback={<PageLoader />}>
              <DesignPage />
            </Suspense>
          }
        />
        <Route
          path="ai"
          element={
            <Suspense fallback={<PageLoader />}>
              <AiLabPage />
            </Suspense>
          }
        />
        <Route
          path="extensions"
          element={
            <Suspense fallback={<PageLoader />}>
              <ExtensionsPage />
            </Suspense>
          }
        />
        <Route
          path="workspace"
          element={
            <Suspense fallback={<PageLoader />}>
              <WorkspacePage />
            </Suspense>
          }
        />
        <Route
          path="open-source"
          element={
            <Suspense fallback={<PageLoader />}>
              <OpenSourcePage />
            </Suspense>
          }
        />
        <Route
          path="favorites"
          element={
            <Suspense fallback={<PageLoader />}>
              <DashboardPage />
            </Suspense>
          }
        />
        <Route
          path="activity"
          element={
            <Suspense fallback={<PageLoader />}>
              <DashboardPage />
            </Suspense>
          }
        />
        <Route
          path="docs"
          element={
            <Suspense fallback={<PageLoader />}>
              <DocsPage />
            </Suspense>
          }
        />
        <Route
          path="about"
          element={
            <Suspense fallback={<PageLoader />}>
              <StaticPage page="about" />
            </Suspense>
          }
        />
        <Route
          path="changelog"
          element={
            <Suspense fallback={<PageLoader />}>
              <StaticPage page="changelog" />
            </Suspense>
          }
        />
        <Route
          path="roadmap"
          element={
            <Suspense fallback={<PageLoader />}>
              <StaticPage page="roadmap" />
            </Suspense>
          }
        />
        <Route
          path="contributing"
          element={
            <Suspense fallback={<PageLoader />}>
              <StaticPage page="contributing" />
            </Suspense>
          }
        />
        <Route
          path="privacy"
          element={
            <Suspense fallback={<PageLoader />}>
              <StaticPage page="privacy" />
            </Suspense>
          }
        />
        <Route
          path="terms"
          element={
            <Suspense fallback={<PageLoader />}>
              <StaticPage page="terms" />
            </Suspense>
          }
        />
        <Route
          path="contact"
          element={
            <Suspense fallback={<PageLoader />}>
              <StaticPage page="contact" />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<PageLoader />}>
              <StaticPage page="404" />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}
export function App() {
  return <AppRoutes />;
}
