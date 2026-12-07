# Changelog

All notable changes to CodeKit are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project intends to follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Provider-backed GitHub, npm, OSV, and Visual Studio Marketplace client foundations.
- Additional workflow pages, design utilities, workspace tools, and documentation improvements.

## [0.1.0] - 2026-12-06

### Added

- Initial CodeKit monorepo with web, API, core, shared types, UI tokens, and VS Code extension packages.
- Responsive English and Arabic product interface with localized routes, RTL layout, light/dark themes, command palette, favorites, recent activity, and local persistence.
- Code Intelligence workflows for structured formats, source text, encodings, hashes, UUIDs, JWT decoding, timestamps, and regular expressions.
- GitHub public profile, repository, search, user, contributor, release, and event exploration.
- npm package search, metadata, dependencies, maintainers, licenses, versions, sizes, and download statistics.
- API Studio request builder, response inspection, GraphQL support, cURL generation, HTTP status reference, and local request history.
- OSV lookup, local secret scanning, `.env` validation, and security-header review.
- Design palette, WCAG contrast, gradient, SVG optimizer, and SVG-to-JSX tools.
- Optional server-side AI adapter for code explanation, review, README drafting, and commit messages.
- Local-first snippet library, notes, Gitignore generation, Compose templates, and JSON backup import/export.
- Open Source repository and good-first-issue discovery using GitHub search results.
- Official Visual Studio Marketplace extension discovery.
- Separate CodeKit VS Code extension with commands, configuration, tests, and packaging scripts.
- Fastify API with Zod validation, rate limiting, structured redacted logging, and SSRF-protected proxy route.
- Vitest, React Testing Library, ESLint, TypeScript, and production-build configuration.
- Product, privacy, security, contribution, support, roadmap, API integration, and deployment documentation.
- GitHub issue templates, pull request template, CI, security, and release workflows.

### Security

- No provider secrets are exposed to frontend code.
- The server proxy blocks local and private network targets and rejects URL credentials.
- Logs redact authorization headers, cookies, prompts, and user content.

[Unreleased]: https://github.com/HSG6/CodeKit/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/HSG6/CodeKit/releases/tag/v0.1.0
