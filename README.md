<div align="center">

<img src="assets/codekit-logo.svg" alt="CodeKit logo" width="96" />

# CodeKit

**Everything developers need. One powerful workspace.**

[![CI](https://github.com/HSG6/CODEKIT/actions/workflows/ci.yml/badge.svg)](https://github.com/HSG6/CODEKIT/actions/workflows/ci.yml)
[![Security](https://github.com/HSG6/CODEKIT/actions/workflows/security.yml/badge.svg)](https://github.com/HSG6/CODEKIT/actions/workflows/security.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-245C49.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF.svg)](https://vite.dev/)

CodeKit is an open-source developer ecosystem that brings code intelligence, GitHub exploration, npm analytics, API workflows, security review, design utilities, optional AI assistance, and local-first productivity tools into one focused workspace.

[Documentation](https://github.com/HSG6/CODEKIT/tree/main/docs) · [Contributing](CONTRIBUTING.md) · [Privacy](PRIVACY.md) · [Roadmap](ROADMAP.md) · [Security](SECURITY.md)

</div>

---

## Why CodeKit?

Developers usually stitch together isolated websites, browser tabs, scripts, and documentation. CodeKit replaces that fragmented experience with a coherent, fast workspace that follows three practical rules:

1. **Real data or no data.** Public GitHub, npm, OSV, and Visual Studio Marketplace views use documented APIs and label their source and freshness.
2. **Local-first by default.** Formatters, secret scanners, design calculators, notes, and snippets process user content in the browser.
3. **Honest capability.** JWT decoding does not masquerade as signature verification, download counts are not called unique users, and failures are shown rather than replaced with fake results.

## Highlights

- **Code Intelligence** — format, validate, minify, compare, encode, decode, inspect, and generate common developer data.
- **GitHub Intelligence** — public profile, repository, search, contributor, release, and event exploration through the official REST API.
- **Package Intelligence** — npm versions, maintainers, dependencies, licenses, unpacked size, and real download totals.
- **API Studio** — HTTP request builder, response inspection, GraphQL support, cURL generation, and request history.
- **Security Center** — OSV lookup, local secret scanning, `.env` validation, and response-header review.
- **Design Studio** — tonal palettes, WCAG contrast analysis, CSS gradients, SVG optimization, and SVG-to-JSX conversion.
- **AI Developer Lab** — provider-independent server adapter for explanations, reviews, README drafts, and commit messages.
- **Project Workspace** — local snippets, notes, Gitignore generation, Compose templates, and portable JSON backups.
- **Open Source Hub** — real GitHub search results for active repositories and beginner-friendly issues.
- **Extension Hub** — official Visual Studio Marketplace search with source-labeled install and rating metrics.
- **CodeKit for VS Code** — a separate, lightweight extension with UUID, Base64, JSON, workspace, and commit helpers.

## Current tool catalog

The registry currently contains **121 documented tools and workflows** across ten categories. This is the catalog count: it includes local utilities, focused workflows that share an implementation engine, and live-provider experiences. It does **not** mean 121 separate external providers or 121 authenticated API products. Each tool card links to a working workspace and distinguishes local processing from live data.

| Category             | Focus                                                                                                                   |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Code Intelligence    | JSON, XML, YAML, TOML, HTML, CSS, JavaScript, TypeScript, SQL, Markdown, regex, diff, encoding, JWT, timestamps, hashes |
| GitHub Intelligence  | Profiles, repositories, search, contributors, releases, actions, public events                                          |
| Package Intelligence | npm search, metadata, versions, dependencies, licenses, downloads                                                       |
| API Studio           | REST client, GraphQL, response/header inspection, cURL, HTTP status codes                                               |
| Security Center      | OSV, secret patterns, environment validation, security headers                                                          |
| Design Studio        | Palette, contrast, gradients, SVG optimization, JSX conversion                                                          |
| AI Developer Lab     | Explain, review, README, commit message                                                                                 |
| Extension Hub        | Marketplace discovery and details                                                                                       |
| Project Workspace    | Snippets, notes, Gitignore, Compose, backups                                                                            |
| Open Source Hub      | Trending-style discovery, good first issues                                                                             |

## Architecture

```text
CODEKIT/
├── apps/
│   ├── web/                # React + TypeScript + Vite product UI
│   ├── api/                # Fastify API, AI adapter, SSRF-safe proxy
│   └── vscode-extension/   # Real lightweight VS Code extension
├── packages/
│   ├── core/               # Framework-free utility engine
│   ├── shared-types/       # Cross-package domain types
│   ├── ui/                 # Shared design tokens
│   ├── tools/              # Reserved for shared tool manifests
│   ├── api-clients/        # Reserved for provider adapters
│   └── config/             # Reserved for shared build configuration
├── docs/                   # Architecture and integration contracts
└── .github/                # CI, security, release, and contribution templates
```

### Technology

- **Web:** React 19, TypeScript, Vite, React Router, TanStack Query, Lucide, CSS design system
- **API:** Node.js, Fastify, Zod, provider-independent AI adapter
- **Core:** Framework-free TypeScript utilities with Vitest coverage
- **Extension:** VS Code Extension API, TypeScript, VSCE packaging
- **Quality:** Vitest, React Testing Library, Playwright, ESLint, TypeScript strict mode
- **Deployment:** Vercel-ready static web app plus separately deployable API

## Getting started

### Requirements

- Node.js 22 (see `.nvmrc`)
- pnpm 11 (`corepack enable`)

### Install and run

```powershell
corepack enable
pnpm install
pnpm dev
```

Open `http://localhost:5173`. The web app works without environment variables.

To run the optional API locally in another terminal:

```powershell
pnpm --filter @codekit/api dev
```

Vite currently serves the web application. Set `VITE_API_BASE_URL` when the API is hosted separately; the AI endpoint uses the same-origin `/api/ai` route by default.

### Quality commands

```powershell
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test
pnpm build
pnpm --filter @codekit/web exec playwright install chromium
pnpm test:e2e
```

### VS Code extension

```powershell
pnpm --filter codekit-vscode build
pnpm --filter codekit-vscode test
pnpm --filter codekit-vscode package
code --install-extension apps/vscode-extension/codekit-vscode-0.1.0.vsix
```

See [`apps/vscode-extension/README.md`](apps/vscode-extension/README.md) for commands and security behavior.

## Environment variables

Copy `.env.example` to `.env` for local development. Never expose provider secrets through `VITE_*` variables.

| Variable            | Required | Purpose                                                                          |
| ------------------- | -------- | -------------------------------------------------------------------------------- |
| `GITHUB_TOKEN`      | No       | Optional server-side GitHub token for higher limits or authorized private access |
| `OPENAI_API_KEY`    | No       | Enables the optional AI adapter                                                  |
| `OPENAI_MODEL`      | No       | AI model identifier; defaults to `gpt-4o-mini`                                   |
| `AI_BASE_URL`       | No       | Compatible provider base URL                                                     |
| `AI_PROVIDER`       | No       | Display name for the configured adapter                                          |
| `VITE_API_BASE_URL` | No       | Public API base URL for a separately hosted API                                  |
| `PORT`              | No       | API port; defaults to `8787`                                                     |

## API integrations

| Provider                   | Official documentation                                           | Used for                                                       |
| -------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------- |
| GitHub REST API            | https://docs.github.com/en/rest                                  | Profiles, repositories, search, contributors, releases, events |
| npm Registry               | https://github.com/npm/registry/blob/master/docs/REGISTRY-API.md | Package metadata and versions                                  |
| npm Downloads API          | https://github.com/npm/download-counts                           | Download totals and time series                                |
| OSV                        | https://google.github.io/osv.dev/api/                            | Vulnerability records and affected ranges                      |
| Visual Studio Marketplace  | https://code.visualstudio.com/api                                | Extension discovery and marketplace metrics                    |
| OpenAI-compatible chat API | https://platform.openai.com/docs/api-reference/chat              | Optional AI generation                                         |

Detailed authentication, rate-limit, caching, freshness, and error contracts live in [`docs/API_INTEGRATIONS.md`](docs/API_INTEGRATIONS.md).

## Privacy and security

- Local utilities do not upload their input.
- External integrations send only the query or content required for the action the user starts.
- The API proxy rejects loopback, link-local, private IPv4, and private IPv6 destinations before fetching.
- Server secrets are redacted from structured logs and are never returned to the browser.
- The AI route reports a clear `503` when no provider is configured; it never fabricates a response.

Read [`PRIVACY.md`](PRIVACY.md) and [`SECURITY.md`](SECURITY.md) before operating a hosted deployment.

## Deployment

### Web app

The `vercel.json` build configuration outputs `apps/web/dist`. Configure rewrites for a separately deployed Fastify API and set `VITE_API_BASE_URL` at build time.

### API

The Fastify service is stateless and suitable for a short-lived Node host. Long-running scans, broad crawling, and background indexing should run in a dedicated worker rather than an edge/serverless request.

## Contributing

CodeKit is designed for external contributors. Read [`CONTRIBUTING.md`](CONTRIBUTING.md), pick an open issue, and keep pull requests focused. Behavioral changes should include tests and user-facing documentation.

## Project governance

- [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) — community expectations
- [`SECURITY.md`](SECURITY.md) — private vulnerability reporting
- [`SUPPORT.md`](SUPPORT.md) — where to ask for help
- [`CHANGELOG.md`](CHANGELOG.md) — release history
- [`ROADMAP.md`](ROADMAP.md) — prioritized direction

## License

CodeKit is released under the [MIT License](LICENSE). The project name, logo, and original visual identity are part of this repository unless separately stated.

## Acknowledgments

Thanks to the maintainers of GitHub, npm, OSV, OpenSSF, the VS Code extension community, and every developer who contributes code, documentation, localization, bug reports, and product feedback.
