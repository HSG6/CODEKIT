# API Integration Registry

This document defines every external data source used by the current CodeKit release. Metrics must retain their provider meaning and must not be relabeled as unique users, traffic, or verified security.

## GitHub REST API

- **Provider:** GitHub, Inc.
- **Official documentation:** https://docs.github.com/en/rest
- **Endpoints:** `/users/{username}`, `/users/{username}/repos`, `/repos/{owner}/{repo}`, `/repos/{owner}/{repo}/contributors`, `/repos/{owner}/{repo}/releases`, `/search/repositories`, `/search/users`, `/events`
- **Authentication:** None for public resources. An optional server-side token increases limits and enables authorized private access.
- **Rate limit:** 60 unauthenticated requests/hour for REST resources; 10 requests/minute for unauthenticated search. Authenticated limits are documented by GitHub and vary by account type.
- **Permissions:** Public resources require none. Private resources require a token with repository access.
- **Response schema:** JSON; repository and user fields are validated at the client boundary.
- **Errors:** 404 for unavailable resources, 401/403 for authorization failures, 403 or 429 for rate limits.
- **Cache:** Public query results may be cached briefly in the TanStack Query layer. Do not persist private responses in shared caches.
- **Freshness:** Display the response timestamp. GitHub data itself can be delayed.
- **Attribution:** Link to the repository or profile and label the source “GitHub REST API.”

## npm Registry API

- **Provider:** npm, Inc. / npm open source project.
- **Official documentation:** https://github.com/npm/registry/blob/master/docs/REGISTRY-API.md
- **Endpoint:** `https://registry.npmjs.org/{package}` and `https://registry.npmjs.org/-/v1/search`
- **Authentication:** None for public packages.
- **Rate limit:** No fixed public limit is published; clients should cache and avoid redundant requests.
- **Permissions:** None.
- **Response schema:** Package metadata includes `dist-tags`, `versions`, `time`, `repository`, `maintainers`, and per-version dependencies/license/size.
- **Errors:** 404 for an unpublished package; invalid names return a client error.
- **Cache:** Cache package metadata by exact name and search query.
- **Freshness:** Display the response timestamp and the latest version's publication date.
- **Attribution:** Link to the npm package page and label the source “npm Registry.”

## npm Downloads API

- **Provider:** npm, Inc.
- **Official documentation:** https://github.com/npm/download-counts
- **Endpoints:** `https://api.npmjs.org/downloads/point/{period}/{package}` and `/downloads/range/last-month/{package}`
- **Authentication:** None for public packages.
- **Rate limit:** No fixed public limit is published; apply conservative caching.
- **Permissions:** None.
- **Response schema:** Download totals and a dated range.
- **Errors:** 404 for unknown packages; 400 for invalid package names.
- **Cache:** Cache point and range data separately because they have different freshness.
- **Freshness:** Show the exact API start/end dates.
- **Attribution:** Label as “npm downloads API.” These are downloads, **not unique users**.

## OSV API

- **Provider:** Google Open Source Vulnerabilities project.
- **Official documentation:** https://google.github.io/osv.dev/api/
- **Endpoint:** `https://api.osv.dev/v1/query`
- **Authentication:** None for public records.
- **Rate limit:** No fixed public limit is published; cache identical package/version queries.
- **Permissions:** None.
- **Response schema:** Advisory ID, summary, details, aliases, affected package/version ranges, severity when provided, references, and timestamps.
- **Errors:** Invalid requests return a client error; upstream availability errors are shown directly.
- **Cache:** Cache by package and exact version for a short period.
- **Freshness:** Show query time and advisory modification time when available.
- **Attribution:** Link to the original advisory reference. Scanner findings are not proof that a project is safe.

## Visual Studio Marketplace API

- **Provider:** Microsoft / Visual Studio Marketplace.
- **Official documentation:** https://code.visualstudio.com/api
- **Endpoint:** `https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery`
- **Authentication:** None for public extension discovery.
- **Rate limit:** No fixed public limit is published; use caching and modest request frequency.
- **Permissions:** None.
- **Response schema:** Publisher, extension identity, description, versions, publication date, and marketplace statistics.
- **Errors:** HTTP and extension-not-found states are surfaced to the user.
- **Cache:** Cache search queries and extension details separately.
- **Freshness:** Display request time and version publication date.
- **Attribution:** Link to the actual Marketplace page. Installation counts are marketplace installs, not unique users.

## OpenAI-compatible Chat Completions API

- **Provider:** Configurable compatible provider.
- **Official documentation:** https://platform.openai.com/docs/api-reference/chat
- **Endpoint:** `{AI_BASE_URL}/chat/completions`
- **Authentication:** Server-side `OPENAI_API_KEY`; never exposed to the browser.
- **Rate limit:** Provider-specific. The CodeKit API adds a global 120 requests/minute limit per client.
- **Permissions:** Determined by the configured provider key.
- **Response schema:** Provider response is checked for a non-empty assistant message; reported token usage is passed through when available.
- **Errors:** Provider failures return an honest server error. Without configuration, the route returns `503` and never fabricates output.
- **Cache:** AI responses are not cached by default.
- **Freshness:** Display the configured provider and model in the UI.
- **Attribution:** Generated output is labeled as AI assistance and is not represented as verified or safe.

## Request handling

- All browser requests use timeouts and surface upstream status messages.
- Server routes validate input with Zod and apply rate limiting.
- The server proxy resolves hostnames and blocks loopback, link-local, private IPv4, and private IPv6 addresses before fetching.
- Structured logs redact authorization headers, cookies, prompts, and user content.
