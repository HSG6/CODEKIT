# Security Policy

## Supported versions

CodeKit is currently pre-1.0. Security fixes are applied to the latest `main` branch and the newest published release.

| Version          | Supported |
| ---------------- | --------- |
| `0.1.x` / `main` | Yes       |
| Older versions   | No        |

## Reporting a vulnerability

Please do **not** open a public issue for a suspected vulnerability.

1. Use GitHub's **Security → Report a vulnerability** private advisory form for this repository.
2. Include the affected component, impact, reproduction steps, and any proof-of-concept details.
3. If private reporting is unavailable, contact the repository owner through their public GitHub profile and ask for a private channel.

You can expect an acknowledgement within seven days. Maintainers will coordinate validation, remediation, disclosure timing, and credit. Please allow a reasonable remediation window before public disclosure.

## Security model

- Local browser tools receive user content and should not transmit it.
- The API proxy validates URL protocols, rejects credentials in URLs, resolves DNS, and blocks loopback, link-local, private IPv4, and private IPv6 targets.
- Provider keys are server-only environment variables. API logs redact authorization headers, cookies, prompts, and user content.
- The API applies request validation and rate limiting.
- The marketplace and package views use documented public APIs rather than scraping private services.
- AI output is untrusted generated content and must be reviewed and tested.

## Supported security scope

- Authentication and authorization bypass.
- SSRF and unrestricted server-side requests.
- Secret exposure in source, logs, responses, or built assets.
- Cross-site scripting or unsafe HTML/script execution.
- Local-storage import attacks or malformed external payloads.
- Dependency vulnerabilities with a demonstrated impact.

## Out of scope

- Missing hardening on a hypothetical deployment.
- Reports requiring access to another user's account or private data.
- Social engineering, spam, or automated denial of service.
- Claims that a scanner proves a project is completely secure.

## Disclosure

We aim to acknowledge, reproduce, remediate, and disclose responsibly. We will credit reporters who want attribution. Security fixes may be acknowledged in the changelog and release notes.
