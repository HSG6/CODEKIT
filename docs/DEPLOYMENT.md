# Deployment

## Vercel web deployment

The repository includes `vercel.json` with the Vite build command and `apps/web/dist` output directory.

### Import the repository

1. Create a Vercel project from `HSG6/CodeKit`.
2. Use the detected Vite framework settings.
3. Keep the build command as `pnpm --filter @codekit/web build`.
4. Set the output directory to `apps/web/dist`.
5. Add any required environment variables from `.env.example`.

Do not add provider secrets as `VITE_*` variables. Vite variables are bundled into public frontend assets.

### Routing

The web app uses localized client-side routes such as `/en/tools/json-formatter`. Ensure the deployment rewrites unknown application routes to `index.html` while leaving `/api/*` and static assets untouched. The included Vercel configuration includes an API rewrite but may need to be adjusted for the actual API hosting URL.

## API deployment

`apps/api` is a standard Fastify Node service:

```powershell
pnpm --filter @codekit/api build
pnpm --filter @codekit/api start
```

Required runtime configuration:

- `PORT` (optional, default `8787`)
- `OPENAI_API_KEY` (optional; enables `/api/ai`)
- `OPENAI_MODEL`, `AI_BASE_URL`, `AI_PROVIDER` (optional)
- `GITHUB_TOKEN` (optional; reserved for future authenticated server routes)

Deploy the API on a Node-compatible host. Vercel functions can host short stateless requests, but long-running scans, repository indexing, and background jobs should use a dedicated worker or job queue.

## Health check

```http
GET /api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "codekit-api",
  "timestamp": "..."
}
```

## Security headers

The static configuration sets common browser security headers. A production CDN should additionally configure a restrictive Content Security-Policy after analytics and deployment domains are known. Avoid broad `connect-src *`; list only the provider and API origins used by the deployment.

## Caching

Provider responses should be cached only where their documentation permits it. Do not place authenticated or private repository responses in a shared CDN cache. The current client layer uses short-lived query caching and displays the update timestamp.

## Release checklist

1. `pnpm typecheck`
2. `pnpm lint`
3. `pnpm format:check`
4. `pnpm test`
5. `pnpm build`
6. `pnpm --filter @codekit/web exec playwright install chromium`
7. `pnpm test:e2e`
8. Verify `/en` and `/ar`, mobile navigation, command palette, local tools, and one live provider request.
9. Verify the AI route returns an honest `503` when no provider is configured.
10. Check security headers, robots.txt, sitemap.xml, and canonical metadata.
11. Update `CHANGELOG.md` and tag the release.

## VS Code extension release

```powershell
pnpm --filter codekit-vscode build
pnpm --filter codekit-vscode test
pnpm --filter codekit-vscode package
```

Publish the generated `.vsix` to a Visual Studio Marketplace publisher only after the publisher account and extension signing/review requirements are confirmed by the owner.
