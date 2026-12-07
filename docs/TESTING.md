# Test Report

_Last verification: December 7, 2026_

This report records automated checks executed in the local development environment. Live-provider behavior is not claimed unless a live request is explicitly documented.

## Automated coverage

| Area              | Coverage                                                                                                                                                                                                                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Core utilities    | JSON/XML/CSS/JavaScript transforms; JSON/CSV/config conversion; Base32/Base64URL/Hex/Unicode; diffs; durations; versions; hashes; WCAG contrast; SVG; secret scanning; `.env` validation; SSRF URL rules; Gitignore; cURL; JSON Lines; JSON string escaping; Roman numerals; Luhn; ISBN; IPv4; MAC normalization; Unix permissions; sensitive-text redaction |
| API               | Private/public IP classification, Fastify SSRF helper, health endpoint, AI request validation, truthful `503` when no AI provider is configured, proxy URL requirement, private-network blocking, non-HTTP protocol blocking                                                                                                                                 |
| VS Code extension | Base64 round trip, JSON formatting, commit-message helper                                                                                                                                                                                                                                                                                                    |
| Web               | Favorites persistence/import, English/Arabic switching and RTL direction, localized tool-card rendering, 121-tool catalog integrity, generated sitemap and robots.txt coverage of every tool in both locales                                                                                                                                                 |
| End to end        | Desktop and mobile Chromium coverage for identity, command palette, local JSON transformation, Arabic/RTL, horizontal-overflow-free layout, language-switch routing, favorites persistence, and mobile navigation                                                                                                                                            |

## Commands

```powershell
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test
pnpm build
pnpm --filter @codekit/web exec playwright install chromium
pnpm test:e2e
```

## Result snapshot

- TypeScript checks: **passed** for the web, API, core, and VS Code extension packages.
- ESLint: **passed** with zero reported warnings or errors.
- Prettier formatting check: **passed**.
- Unit and component tests: **41 passed** — 8 API tests, 3 extension tests, 23 core tests, and 7 web tests.
- Production builds: **passed** for web, API, core, UI tokens, and VS Code extension.
- Sitemap generation: **passed** — 280 localized URLs for 121 catalog tools; the generator reads the live catalog and fails loudly on an empty or duplicated catalog.
- Playwright: **13 passed, 1 skipped** across desktop and mobile Chromium; the skipped case is the intentionally desktop-only mobile-navigation scenario.
- Lighthouse (in-browser audit of `/en`, `/ar`, `/en/tools/json-formatter`, `/ar/tools/json-formatter`): **100 accessibility, 100 best practices, 100 SEO**, with no reported failures and no console errors.
- Arabic localization: route, document direction, shared interface copy, tool labels, provider pages, security tools, API Studio, workspace helpers, and static pages are covered by the web suite and RTL end-to-end scenarios.
- Responsive layout: verified free of horizontal overflow across 30 localized routes at Pixel 7 and desktop widths.

## Manual and future coverage

The following remain priorities and are not represented as completed coverage:

- Live provider success, quota, malformed-response, and CORS failure paths for every external API.
- Full keyboard-only command-palette traversal.
- Visual regression baselines for light and dark themes.
- Screen-reader review with NVDA, VoiceOver, and TalkBack.
- Provider contract tests against authenticated GitHub, npm, OSV, and Marketplace APIs.

Tests should be expanded in the same pull request as behavioral changes. Provider behavior should be mocked at the client boundary so the automated suite remains deterministic and does not consume external rate limits.
