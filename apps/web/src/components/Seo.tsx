import { useEffect } from 'react';

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function useSeo(title: string, description: string, path = '', locale = 'en', enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const fullTitle =
      title === 'CodeKit'
        ? locale === 'ar'
          ? 'CodeKit — كل ما يحتاجه المطورون. مساحة عمل واحدة قوية.'
          : 'CodeKit — Everything developers need. One powerful workspace.'
        : `${title} — CodeKit`;
    const canonicalPath = path.replace(/^\//, '');
    const canonical = `${window.location.origin}/${locale}${canonicalPath ? `/${canonicalPath}` : ''}`;
    const alternateBase = canonicalPath ? `/${canonicalPath}` : '';
    document.title = fullTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', locale === 'ar' ? 'ar_AR' : 'en_US');
    upsertMeta(
      'meta[property="og:locale:alternate"]',
      'property',
      'og:locale:alternate',
      locale === 'ar' ? 'en_US' : 'ar_AR'
    );
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    let canonicalElement = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalElement) {
      canonicalElement = document.createElement('link');
      canonicalElement.rel = 'canonical';
      document.head.appendChild(canonicalElement);
    }
    canonicalElement.href = canonical;
    for (const language of ['en', 'ar'] as const) {
      let alternate = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${language}"]`);
      if (!alternate) {
        alternate = document.createElement('link');
        alternate.rel = 'alternate';
        alternate.hreflang = language;
        document.head.appendChild(alternate);
      }
      alternate.href = `${window.location.origin}/${language}${alternateBase}`;
    }
    let script = document.head.querySelector<HTMLScriptElement>('script[data-codekit-structured-data]');
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.codekitStructuredData = 'true';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'CodeKit',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      description,
      url: canonical,
      inLanguage: locale,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
    });
  }, [title, description, path, locale, enabled]);
}
