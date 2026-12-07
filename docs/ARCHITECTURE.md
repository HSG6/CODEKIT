# Architecture

## Product boundaries

CodeKit is a modular monorepo with four boundaries:

1. **Presentation:** `apps/web` owns routing, interaction, visual design, localization, and client state.
2. **Domain utilities:** `packages/core` owns deterministic, framework-free transformations and validation.
3. **Service boundary:** `apps/api` owns secrets, provider adapters, SSRF-sensitive fetches, rate limiting, and server logging.
4. **Editor integration:** `apps/vscode-extension` exposes a small set of fast local commands without duplicating the web application.

## Web data flow

```text
User action
   │
   ├── local utility ──> @codekit/core ──> browser output
   │
   └── live integration ──> typed API client ──> provider API
                                │
                                ├── provider error ──> honest UI error
                                └── validated payload ──> source + timestamp UI
```

The API client layer in `apps/web/src/lib/api.ts` centralizes timeouts, abort behavior, provider headers, and response shapes. TanStack Query is available for shared server state; local UI preferences use React context and browser storage.

## Server data flow

```text
Browser ──> Fastify
  ├── schema validation (Zod)
  ├── rate limiter
  ├── route handler
  │    ├── AI provider adapter (secret from environment)
  │    └── SSRF-safe proxy (DNS + private-range validation)
  └── structured, redacted logs
```

## Privacy model

Local transformations never call the API. External workflows are explicit actions. The API proxy never accepts URL credentials and blocks private destinations. Provider secrets are server-only. Error responses avoid echoing request bodies.

## State model

- **Server state:** provider responses, managed by API clients and TanStack Query when adopted.
- **Shared client state:** locale, favorites, recent activity, theme, and workspace persistence.
- **Ephemeral state:** request forms, editor contents, and loading/error status within a page.
- **Private local state:** notes, snippets, and request history in `localStorage`; backup export is user initiated.

## Extension boundary

The VS Code extension uses the Extension API and provides UUID, Base64, JSON inspection, workspace opening, and commit-message helpers. It does not proxy secrets or copy the full web application.

## Adding capabilities

Prefer extending the shared core and category page before adding another standalone page. Reuse source attribution, loading, error, and copy components. New live providers require an entry in `docs/API_INTEGRATIONS.md`.
