import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Github,
  Globe2,
  LockKeyhole,
  Package,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap
} from 'lucide-react';
import { useLocale } from '../i18n';
import { categories, featuredTools, latestTools } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { ToolGlyph } from '../components/ToolCard';

export function HomePage() {
  const { locale, t } = useLocale();
  const isAr = locale === 'ar';
  return (
    <>
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="status-dot" />
              {t('heroEyebrow')}
            </span>
            <h1>
              {t('heroTitle')}
              <br />
              <em>{t('heroTitleAccent')}</em>
            </h1>
            <p>{t('heroDescription')}</p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" to={`/${locale}/tools`}>
                {t('getStarted')}
                <ArrowRight size={17} />
              </Link>
              <a
                className="button button-secondary button-large"
                href="https://github.com/HSG6/CODEKIT"
                target="_blank"
                rel="noreferrer"
              >
                {t('viewGitHub')}
                <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-trust">
              <span>
                <CheckCircle2 size={15} /> {t('Open source')}
              </span>
              <span>
                <LockKeyhole size={15} /> {t('Local-first')}
              </span>
              <span>
                <Globe2 size={15} /> {t('English + العربية')}
              </span>
            </div>
          </div>
          <div className="hero-product">
            <div className="product-window">
              <div className="window-bar">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>{t('codekit / workspace')}</span>
                <span className="window-status">{t('● Live')}</span>
              </div>
              <div className="window-body">
                <div className="window-sidebar">
                  <span className="window-line active" />
                  <span className="window-line" />
                  <span className="window-line short" />
                  <span className="window-line" />
                  <span className="window-line short" />
                </div>
                <div className="window-main">
                  <div className="window-search">⌕ &nbsp; {t('Search tools...')}</div>
                  <div className="window-cards">
                    <div>
                      <span className="mini-icon green">
                        <Code2 size={12} />
                      </span>
                      <b>{isAr ? 'منسّق JSON' : 'JSON Formatter'}</b>
                      <small>{t('Ready to format')}</small>
                    </div>
                    <div>
                      <span className="mini-icon blue">
                        <Github size={12} />
                      </span>
                      <b>{t('Repository health')}</b>
                      <small>{t('Public metadata ready')}</small>
                    </div>
                    <div>
                      <span className="mini-icon amber">
                        <ShieldCheck size={12} />
                      </span>
                      <b>{t('Security scan')}</b>
                      <small>{t('Advisory results only')}</small>
                    </div>
                  </div>
                  <div className="window-chart">
                    <div className="chart-label">
                      <span>{t('Package downloads')}</span>
                      <b>{t('Live API')}</b>
                    </div>
                    <div className="chart-bars">
                      {[24, 38, 32, 48, 44, 63, 58, 76, 68, 84, 78, 92].map((height, index) => (
                        <i style={{ height: `${height}%` }} key={index} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="floating-chip floating-chip-one">
              <Zap size={14} /> {t('Practical tools ready')}
            </div>
            <div className="floating-chip floating-chip-two">
              <span className="status-dot" /> {t('Real API data')}
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t('The toolkit')}</span>
            <h2>{t('featured')}</h2>
            <p>{t('featuredDescription')}</p>
          </div>
          <Link className="text-link" to={`/${locale}/tools`}>
            {t('explore')}
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="tool-grid">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
      <section className="section section-muted">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t('One workspace')}</span>
            <h2>{t('categories')}</h2>
            <p>{t('categoriesDescription')}</p>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link key={category.id} to={`/${locale}/tools?category=${category.id}`} className="category-card">
              <span className="category-icon">
                <ToolGlyph icon={category.icon} />
              </span>
              <div>
                <h3>{isAr ? category.labelAr : category.label}</h3>
                <p>{isAr ? category.descriptionAr : category.description}</p>
              </div>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="split-showcase">
          <div className="showcase-copy">
            <span className="eyebrow">{t('Signal, not noise')}</span>
            <h2>{t('Make complex workflows feel simple.')}</h2>
            <p>
              {t(
                'CodeKit turns scattered APIs and opaque outputs into clear, trustworthy workflows. Every number includes its source and freshness; every local utility tells you what leaves your browser.'
              )}
            </p>
            <ul className="feature-list">
              <li>
                <span>
                  <Github size={18} />
                </span>
                <div>
                  <strong>{t('GitHub intelligence')}</strong>
                  <p>
                    {t('Explore profiles, repositories, contributors, releases, Actions workflows, and public events.')}
                  </p>
                </div>
              </li>
              <li>
                <span>
                  <Package size={18} />
                </span>
                <div>
                  <strong>{t('Package intelligence')}</strong>
                  <p>{t('Inspect npm metadata, versions, dependencies, licenses, and real download totals.')}</p>
                </div>
              </li>
              <li>
                <span>
                  <Terminal size={18} />
                </span>
                <div>
                  <strong>{t('API Studio')}</strong>
                  <p>{t('Build requests, compare responses, inspect headers, and save collections locally.')}</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="showcase-panel">
            <div className="showcase-panel-head">
              <span className="status-dot" /> {t('Data provenance')} <small>{t('Every live metric')}</small>
            </div>
            <div className="health-bars provenance-bars">
              <div>
                <span>GitHub</span>
                <i>
                  <b style={{ width: '100%' }} />
                </i>
                <strong>{t('REST API')}</strong>
              </div>
              <div>
                <span>npm</span>
                <i>
                  <b style={{ width: '100%' }} />
                </i>
                <strong>{t('Registry')}</strong>
              </div>
              <div>
                <span>OSV</span>
                <i>
                  <b style={{ width: '100%' }} />
                </i>
                <strong>{t('Advisories')}</strong>
              </div>
            </div>
            <small className="data-note">
              {t('Source links and last-updated timestamps appear beside live results.')}
            </small>
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t('Always improving')}</span>
            <h2>{t('newTools')}</h2>
            <p>{t('New utilities, integrations, and workflows for your stack.')}</p>
          </div>
        </div>
        <div className="tool-grid tool-grid-four">
          {latestTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} compact />
          ))}
        </div>
      </section>
      <section className="section">
        <div className="why-grid">
          <div>
            <span className="eyebrow">{t('why')}</span>
            <h2>{t('whyDescription')}</h2>
          </div>
          <div className="why-card">
            <Sparkles size={21} />
            <h3>{t('Calm by design')}</h3>
            <p>
              {t('Clear hierarchy, generous space, and no distracting effects. The interface stays out of your way.')}
            </p>
          </div>
          <div className="why-card">
            <LockKeyhole size={21} />
            <h3>{t('Private by default')}</h3>
            <p>
              {t(
                'Most tools process content in your browser. External integrations are clearly labeled before data is sent.'
              )}
            </p>
          </div>
          <div className="why-card">
            <Github size={21} />
            <h3>{t('Transparent by nature')}</h3>
            <p>
              {t(
                'Real sources, visible timestamps, honest failures, and an open-source community behind every release.'
              )}
            </p>
          </div>
        </div>
      </section>
      <section className="section open-source-banner">
        <div>
          <span className="eyebrow">{t('Open source, always')}</span>
          <h2>
            {t('Built with developers,')}
            <br />
            {t('for developers.')}
          </h2>
          <p>
            {t(
              'Use CodeKit freely. Read the source. Shape the roadmap. Every contribution makes the workspace better for everyone.'
            )}
          </p>
          <a className="button button-primary" href="https://github.com/HSG6/CODEKIT" target="_blank" rel="noreferrer">
            {t('Star on GitHub')}
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="contributor-art">
          <div className="avatar avatar-a">A</div>
          <div className="avatar avatar-b">M</div>
          <div className="avatar avatar-c">S</div>
          <div className="avatar avatar-d">K</div>
          <span className="contributor-plus">+</span>
        </div>
      </section>
      <Faq />
    </>
  );
}

function Faq() {
  const { locale, t } = useLocale();
  const items =
    locale === 'ar'
      ? [
          {
            q: 'هل أحتاج إلى حساب؟',
            a: 'لا. كل الأدوات الأساسية تعمل محلياً، ويمكن استخدام واجهات GitHub وnpm دون تسجيل دخول.'
          },
          {
            q: 'هل تُرفع بياناتي؟',
            a: 'الأدوات المحلية تعالج المحتوى داخل المتصفح. توضح كل أداة خارجية متى تُرسل البيانات وأين.'
          },
          {
            q: 'هل تعمل الاستعلامات على الكود الحقيقي؟',
            a: 'نعم، تعتمد أدوات التنسيق على تحليل فعلي. لا ندّعي تنفيذ أو ترجمة الكود دون محرك مناسب.'
          },
          {
            q: 'كيف تعمل أدوات الذكاء الاصطناعي؟',
            a: 'عبر محول مزود مستقل. يلزم مفتاح API اختياري على الخادم، ولا تُعرض الأسرار في المتصفح.'
          }
        ]
      : [
          {
            q: 'Do I need an account?',
            a: 'No. Core utilities work locally, and public GitHub and npm data can be used without signing in.'
          },
          {
            q: 'Is my data uploaded?',
            a: 'Local tools process content in your browser. External tools clearly state when data is sent and where.'
          },
          {
            q: 'Do tools execute my code?',
            a: 'Formatters parse real content. We never claim to execute or compile code without an appropriate engine.'
          },
          {
            q: 'How does the AI lab work?',
            a: 'It uses a provider-independent adapter. An optional server-side API key is required and secrets never reach the browser.'
          }
        ];
  return (
    <section className="section faq-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{t('FAQ')}</span>
          <h2>{t('Frequently asked questions')}</h2>
        </div>
      </div>
      <div className="faq-grid">
        {items.map((item) => (
          <details key={item.q}>
            <summary>
              {item.q}
              <span>+</span>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
