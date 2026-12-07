import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const appDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const catalogPath = resolve(appDirectory, 'src/data/tools.ts');

/**
 * Loads the catalog through Node type stripping when available and falls back to a
 * formatting-tolerant source scan on older runtimes, so sitemap generation never
 * silently produces an incomplete catalog.
 */
async function loadCatalog() {
  try {
    const module = await import(pathToFileURL(catalogPath).href);
    if (Array.isArray(module.tools) && module.tools.length > 0) return module.tools;
  } catch {
    // fall through to the source scan below
  }
  const source = await readFile(catalogPath, 'utf8');
  const catalogSource = source.split('export const categories')[0];
  const ids = new Set([
    ...[...catalogSource.matchAll(/\bid:\s*'([^']+)'/g)].map((match) => match[1]),
    ...[...catalogSource.matchAll(/additionalTool\(\s*'([^']+)'/g)].map((match) => match[1])
  ]);
  return [...ids].map((id) => ({ id }));
}

const tools = await loadCatalog();
if (!Array.isArray(tools) || tools.length === 0) {
  throw new Error('Tool catalog is empty; refusing to generate an incomplete sitemap.');
}
const duplicateIds = tools.map((tool) => tool.id).filter((id, index, all) => all.indexOf(id) !== index);
if (duplicateIds.length > 0) {
  throw new Error(`Duplicate tool ids detected: ${[...new Set(duplicateIds)].join(', ')}`);
}

const publicPaths = [
  '',
  '/tools',
  '/github',
  '/packages',
  '/apis',
  '/security',
  '/design',
  '/ai',
  '/extensions',
  '/workspace',
  '/open-source',
  '/docs',
  '/about',
  '/changelog',
  '/roadmap',
  '/contributing',
  '/privacy',
  '/terms',
  '/contact'
];

const toolPaths = tools.map((tool) => `/tools/${tool.id}`);
const paths = [...new Set([...publicPaths, ...toolPaths])].sort();
const siteUrl = (process.env.SITE_URL || 'https://codekit.dev').replace(/\/$/, '');
const escapeXml = (value) => {
  const amp = String.fromCharCode(38);
  const entities = { '&': `${amp}amp;`, '<': `${amp}lt;`, '>': `${amp}gt;`, '"': `${amp}quot;` };
  return value.replace(/[&<>"]/g, (character) => entities[character]);
};

const urls = paths
  .flatMap((path) =>
    ['en', 'ar'].map((locale) => {
      const location = `${siteUrl}/${locale}${path}`;
      const alternate = (hrefLocale) =>
        `<xhtml:link rel="alternate" hreflang="${hrefLocale}" href="${escapeXml(`${siteUrl}/${hrefLocale}${path}`)}" />`;
      const changefreq = path.startsWith('/tools/') ? 'monthly' : 'weekly';
      const priority = path === '' ? '1.0' : path === '/tools' ? '0.9' : path.startsWith('/tools/') ? '0.7' : '0.8';
      return `  <url>\n    <loc>${escapeXml(location)}</loc>\n    ${alternate('en')}\n    ${alternate('ar')}\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
  )
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

await writeFile(resolve(appDirectory, 'public/sitemap.xml'), sitemap, 'utf8');
await writeFile(resolve(appDirectory, 'public/robots.txt'), robots, 'utf8');

console.log(`Generated ${paths.length * 2} localized URLs for ${tools.length} catalog tools (${siteUrl}).`);
