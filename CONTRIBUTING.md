# Contributing to CodeKit

Thanks for helping improve CodeKit. Contributions of code, documentation, localization, accessibility, security research, and product feedback are welcome.

## Before you begin

1. Search existing issues and pull requests to avoid duplicate work.
2. For a large feature, open a short proposal describing the user problem and acceptance criteria.
3. Do not include credentials, private source code, tokens, or personal data in issues or pull requests.

## Development setup

```powershell
corepack enable
pnpm install
pnpm dev
```

The web app runs at `http://localhost:5173`. The optional API runs with:

```powershell
pnpm --filter @codekit/api dev
```

## Quality gates

Run all checks before requesting review:

```powershell
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Project conventions

- Use strict TypeScript and explicit domain types.
- Keep privacy-sensitive transformations in `@codekit/core` or the browser.
- Use documented, real data sources and label provenance and freshness.
- Never replace failed API requests with fabricated or placeholder metrics.
- Add or update tests for behavioral changes.
- Keep UI strings in the locale system when adding new shared interface text.
- Preserve Arabic RTL behavior and keyboard accessibility.

## Adding a local tool

1. Add its definition to `apps/web/src/data/tools.ts` with English and Arabic names/descriptions.
2. Put reusable logic in `packages/core` and test it.
3. Add or extend a tool workspace in `apps/web/src/pages/ToolPage.tsx` or a category page.
4. Document privacy and limitations in the tool guide.
5. Include the localized route in sitemap generation or the static sitemap.

## Adding an API integration

1. Document the provider, endpoint, authentication, permissions, rate limits, schema, cache policy, and attribution in `docs/API_INTEGRATIONS.md`.
2. Create a typed client with timeout, cancellation, safe parsing, and actionable errors.
3. Include source and last-updated information in the UI.
4. Add failure and rate-limit tests.
5. Never place a server secret in a `VITE_*` variable.

## Pull requests

Use a focused title, explain the problem and solution, list verification performed, and link the relevant issue. CI must pass before merge. Draft pull requests are welcome when work is still in progress.

By contributing, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
