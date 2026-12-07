# Privacy Policy

_Last updated: December 6, 2026_

CodeKit is designed to minimize data collection and keep developer content local. This policy explains the behavior of the current open-source project and the default hosted deployment.

## Data processed locally

The browser stores the following under the CodeKit origin:

- Favorites and recent tool activity.
- Theme and locale preferences.
- API request history.
- Developer notes, snippets, and workspace backups.

You can clear this data through browser storage controls. Workspace backup export does not include credentials. Clearing site data may permanently remove local workspace content, so export first when needed.

## Local tools

Formatters, validators, encoders, decoders, hash generators, secret scanners, environment validators, contrast calculations, SVG tools, and workspace generators process input in your browser. These tools do not intentionally transmit that input to a CodeKit server.

## External integrations

When you explicitly use a live-data workflow, the relevant request is sent to the upstream provider:

- **GitHub:** the requested public username, repository, search query, or event list is sent to GitHub.
- **npm:** the exact package name or search query is sent to npm.
- **OSV:** package name and version are sent to OSV.
- **Visual Studio Marketplace:** the extension search query is sent to the Marketplace.
- **AI Lab:** content you submit and the selected prompt are sent to the configured AI provider. This happens only after you request generation.

Each upstream provider has its own privacy policy and retention practices. Read the linked documentation before submitting sensitive material.

## Optional credentials

- A GitHub token, when implemented in a hosted deployment, must remain server-side.
- AI provider keys are read only from server environment variables.
- Secrets are never embedded in the frontend bundle.
- The API logger redacts authorization headers, cookies, prompts, and submitted content.

## Analytics

CodeKit does not include third-party advertising trackers. A future hosted deployment may add privacy-conscious, aggregate analytics with an explicit opt-in or a documented no-tracking default.

## Data retention and sharing

CodeKit does not sell personal data. A hosted operator may retain operational logs for security and reliability according to its published policy. Local application data is not sent to CodeKit maintainers.

## International transfers

Providers may process requests in countries other than your own. Their terms and data-transfer policies apply.

## Your choices

- Use local tools to avoid external transmission.
- Clear browser storage to remove local workspace state.
- Avoid submitting secrets or private code to live integrations.
- Use a self-hosted deployment if you need to control infrastructure.

## Contact

For privacy questions or corrections, open a non-sensitive issue or contact the repository maintainer through GitHub. Security vulnerabilities belong in the process described in `SECURITY.md`.
