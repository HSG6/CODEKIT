import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/CodeWorkspace';
import { useLocale } from '../i18n';

export function DocsPage() {
  const { locale, t } = useLocale();
  return (
    <div>
      <PageHeader
        eyebrow={t('Documentation')}
        title={t('Build with CodeKit')}
        description={t(
          'The source, architecture, integration contracts, and contribution workflow are documented in the repository.'
        )}
      />
      <div className="docs-grid">
        <a className="doc-card" href="https://github.com/HSG6/CODEKIT#readme" target="_blank" rel="noreferrer">
          <BookOpen size={20} />
          <h3>{t('README & architecture')}</h3>
          <p>{t('Installation, scripts, project structure, and deployment guidance.')}</p>
          <span>
            {t('Open on GitHub')} <ExternalLink size={13} />
          </span>
        </a>
        <a
          className="doc-card"
          href="https://github.com/HSG6/CODEKIT/blob/main/CONTRIBUTING.md"
          target="_blank"
          rel="noreferrer"
        >
          <BookOpen size={20} />
          <h3>{t('Contributing guide')}</h3>
          <p>{t('Set up the workspace, run checks, and open a focused pull request.')}</p>
          <span>
            {t('Read guide')} <ExternalLink size={13} />
          </span>
        </a>
        <a
          className="doc-card"
          href="https://github.com/HSG6/CODEKIT/blob/main/PRIVACY.md"
          target="_blank"
          rel="noreferrer"
        >
          <BookOpen size={20} />
          <h3>{t('Privacy & data sources')}</h3>
          <p>{t('Understand what stays local and which external APIs are used.')}</p>
          <span>
            {t('Read privacy')} <ExternalLink size={13} />
          </span>
        </a>
      </div>
      <Link className="button button-secondary" to={`/${locale}/tools`}>
        <ArrowLeft size={16} />
        {t('Back to tools')}
      </Link>
    </div>
  );
}
export function StaticPage({ page }: { page: string }) {
  const { locale, t } = useLocale();
  const content: Record<string, { title: string; eyebrow: string; body: string[] }> = {
    about: {
      title: 'About CodeKit',
      eyebrow: 'The project',
      body: [
        'CodeKit is an open-source developer workspace built around practical, composable tools. It brings code intelligence, GitHub and package exploration, API workflows, security review, design utilities, and optional AI assistance into one coherent interface.',
        'The project prioritizes real data, local-first processing, transparent provenance, and a maintainable monorepo architecture.'
      ]
    },
    changelog: {
      title: 'Changelog',
      eyebrow: 'Release notes',
      body: [
        '## 0.1.0 — Initial foundation',
        'The first CodeKit workspace includes the shared design system, local utility engine, GitHub, npm, OSV, Marketplace, API Studio, security, design, AI adapter, workspace, and open-source flows.',
        'This project is under active development. Check the repository for the latest release notes.'
      ]
    },
    roadmap: {
      title: 'Roadmap',
      eyebrow: 'What comes next',
      body: [
        '- Expand authenticated GitHub workflows and organization analytics.',
        '- Add collection import/export formats and richer local workspace views.',
        '- Add provider adapters for additional AI services and usage accounting.',
        '- Grow end-to-end coverage and publish integration documentation.'
      ]
    },
    contributing: {
      title: 'Contributing',
      eyebrow: 'Build with us',
      body: [
        'CodeKit welcomes focused contributions that improve correctness, accessibility, documentation, or developer experience.',
        'Run pnpm install, pnpm dev, pnpm test, and pnpm build before opening a pull request. Please include tests for behavioral changes and never commit API keys or private data.'
      ]
    },
    privacy: {
      title: 'Privacy policy',
      eyebrow: 'Your data',
      body: [
        'CodeKit stores favorites, activity, notes, snippets, and request history in your browser by default. Local tools process content on your device.',
        'When you explicitly request an external GitHub, npm, OSV, Marketplace, or AI operation, the relevant request data is sent to the documented provider. The workspace does not sell data or upload source code without an explicit action.'
      ]
    },
    terms: {
      title: 'Terms of use',
      eyebrow: 'Responsible use',
      body: [
        'CodeKit is provided under the repository license. External services remain subject to their own terms and availability.',
        'Do not use the API proxy or integrations to access systems you are not authorized to access. Verify generated suggestions and outputs before relying on them.'
      ]
    },
    contact: {
      title: 'Contact',
      eyebrow: 'Get in touch',
      body: [
        'For product questions, bug reports, and contribution proposals, use the GitHub issue tracker or discussion area for HSG6/CODEKIT.',
        'Security reports should follow the private reporting process described in SECURITY.md.'
      ]
    },
    '404': {
      title: 'Page not found',
      eyebrow: '404',
      body: [
        'The page you requested does not exist or has moved.',
        'Try the command palette to find a tool or return to the CodeKit overview.'
      ]
    }
  };
  const item = content[page] ?? content['404'];
  return (
    <div>
      <PageHeader eyebrow={t(item.eyebrow)} title={t(item.title)} />
      <div className="static-copy">
        {item.body.map((paragraph) => (
          <p key={paragraph}>{t(paragraph)}</p>
        ))}
      </div>
      {page === '404' && (
        <Link className="button button-primary" to={`/${locale}`}>
          {t('Back to CodeKit')}
        </Link>
      )}
    </div>
  );
}
