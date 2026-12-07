# Roadmap

This roadmap communicates direction, not a delivery guarantee. Priorities are based on user value, security, maintainability, and the availability of documented upstream APIs.

## 0.2 — Workspace and collection workflows

- API collection import/export with a versioned schema.
- Saved request folders, response snapshots, and environment-variable references.
- Richer snippet editor with language-aware snippets.
- Notes and workspace data migration between CodeKit versions.
- Improved GitHub repository comparison and license views.

## 0.3 — Deeper intelligence

- GitHub organization, commit activity, issue, fork, and Actions analysis with rate-limit awareness.
- npm version history, dependency tree, package alternatives, compatibility, and update reports.
- OSV package batch scanning and dependency manifest import.
- deps.dev and OpenSSF Scorecard integration where official APIs permit.

## 0.4 — Design and AI workflows

- Shared design-token editor and responsive preview.
- Additional AI provider adapters and provider-specific usage accounting.
- Streaming AI responses with cancellation and clear untrusted-output boundaries.
- AI changelog, pull request, test, and SQL assistance workflows.

## 0.5 — Automation and scale

- Playwright end-to-end suite across desktop and mobile breakpoints.
- Public API client package and stable shared response schemas.
- Background workers for long-running scans and repository indexing.
- Sentry-compatible, privacy-conscious error reporting as an optional deployment.

## Continuous priorities

- Security fixes and dependency maintenance.
- WCAG 2.2 AA accessibility improvements.
- Complete Arabic translation coverage and native RTL review.
- Performance budgets, cache policy, and bundle-size monitoring.
- Honest data provenance and freshness on every external metric.

## Explicit non-goals for the near term

- Scraping services against their terms of service.
- Claiming code was executed when it was only formatted or parsed.
- Fabricating rankings, traffic, contribution counts, or unique-user metrics.
- Requiring an account or paid AI provider for basic utilities.
