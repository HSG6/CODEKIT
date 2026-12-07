import { describe, expect, it } from 'vitest';
import { buildServer } from './index.js';

async function withServer(run: (server: Awaited<ReturnType<typeof buildServer>>) => Promise<void>) {
  const server = buildServer();
  await server.ready();
  try {
    await run(server);
  } finally {
    await server.close();
  }
}

describe('codekit api', () => {
  it('reports service health', async () => {
    await withServer(async (server) => {
      const response = await server.inject({ method: 'GET', url: '/api/health' });
      expect(response.statusCode).toBe(200);
      const payload = response.json();
      expect(payload.status).toBe('ok');
      expect(payload.service).toBe('codekit-api');
      expect(Number.isNaN(Date.parse(payload.timestamp))).toBe(false);
    });
  });

  it('rejects malformed AI requests', async () => {
    await withServer(async (server) => {
      const response = await server.inject({ method: 'POST', url: '/api/ai', payload: { mode: '' } });
      expect(response.statusCode).toBe(400);
      expect(response.json().error).toBe('Invalid AI request');
    });
  });

  it('reports a missing AI provider instead of simulating success', async () => {
    await withServer(async (server) => {
      const response = await server.inject({
        method: 'POST',
        url: '/api/ai',
        payload: { mode: 'explain', prompt: 'Explain this', content: 'const a = 1;' }
      });
      expect(response.statusCode).toBe(503);
      expect(response.json().error).toContain('No AI provider');
    });
  });

  it('requires a target url for the proxy', async () => {
    await withServer(async (server) => {
      const response = await server.inject({ method: 'GET', url: '/api/proxy' });
      expect(response.statusCode).toBe(400);
      expect(response.json().error).toBe('url is required');
    });
  });

  it('blocks private network targets through the proxy', async () => {
    await withServer(async (server) => {
      const response = await server.inject({ method: 'GET', url: '/api/proxy?url=http://127.0.0.1:8787/api/health' });
      expect(response.statusCode).toBe(400);
      expect(response.json().error).toBe('Private network targets are blocked');
    });
  });

  it('blocks non-http protocols through the proxy', async () => {
    await withServer(async (server) => {
      const response = await server.inject({ method: 'GET', url: '/api/proxy?url=file:///etc/passwd' });
      expect(response.statusCode).toBe(400);
      expect(response.json().error).toContain('Only HTTP and HTTPS');
    });
  });
});
