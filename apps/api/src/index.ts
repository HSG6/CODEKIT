import Fastify from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import { createAiProvider, requestSchema } from './ai.js';
import { assertSafeUrl } from './security.js';

export function buildServer() {
  const server = Fastify({
    logger: {
      level: process.env.LOG_LEVEL || 'info',
      redact: ['req.headers.authorization', 'req.headers.cookie', 'body.prompt', 'body.content']
    }
  });
  server.register(cors, { origin: true, credentials: false });
  server.register(rateLimit, { max: 120, timeWindow: '1 minute' });
  server.get('/api/health', async () => ({
    status: 'ok',
    service: 'codekit-api',
    timestamp: new Date().toISOString()
  }));
  server.post('/api/ai', async (request, reply) => {
    const parsed = requestSchema.safeParse(request.body);
    if (!parsed.success) return reply.code(400).send({ error: 'Invalid AI request' });
    const provider = createAiProvider();
    if (!provider) return reply.code(503).send({ error: 'No AI provider is configured on the server' });
    try {
      const result = await provider.generate(parsed.data);
      return { ...result, provider: provider.name, model: provider.model };
    } catch (error) {
      request.log.warn({ err: error }, 'AI provider request failed');
      return reply.code(502).send({ error: error instanceof Error ? error.message : 'AI provider request failed' });
    }
  });
  server.get('/api/proxy', async (request, reply) => {
    const query = request.query as { url?: string };
    if (!query.url) return reply.code(400).send({ error: 'url is required' });
    try {
      const url = await assertSafeUrl(query.url);
      const response = await fetch(url, {
        headers: { 'User-Agent': 'CodeKit-API/0.1' },
        signal: AbortSignal.timeout(12000)
      });
      const body = await response.text();
      return reply
        .code(response.status)
        .header('cache-control', 'public, max-age=60')
        .send({ status: response.status, headers: Object.fromEntries(response.headers.entries()), body });
    } catch (error) {
      return reply.code(400).send({ error: error instanceof Error ? error.message : 'Request rejected' });
    }
  });
  return server;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const server = buildServer();
  server.listen({ port: Number(process.env.PORT || 8787), host: '0.0.0.0' }).catch((error) => {
    server.log.error(error);
    process.exit(1);
  });
}
