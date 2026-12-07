import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { tools } from './tools';

const publicDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../../public');

describe('generated SEO assets', () => {
  it('lists every catalog tool in both locales', async () => {
    const sitemap = await readFile(resolve(publicDirectory, 'sitemap.xml'), 'utf8');
    const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    const expected = tools.flatMap((tool) => [
      `https://codekit.dev/en/tools/${tool.id}`,
      `https://codekit.dev/ar/tools/${tool.id}`
    ]);
    for (const location of expected) {
      expect(locations).toContain(location);
    }
    expect(locations.length).toBe((tools.length + 19) * 2);
    expect(sitemap).toContain('hreflang="en"');
    expect(sitemap).toContain('hreflang="ar"');
  });

  it('points robots.txt at the absolute sitemap URL', async () => {
    const robots = await readFile(resolve(publicDirectory, 'robots.txt'), 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Sitemap: https://codekit.dev/sitemap.xml');
  });
});
