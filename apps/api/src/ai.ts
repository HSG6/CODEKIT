import { z } from 'zod';

const requestSchema = z.object({
  mode: z.string().min(1).max(50),
  prompt: z.string().min(1).max(8000),
  content: z.string().max(30000)
});
export type AiRequest = z.infer<typeof requestSchema>;

export interface AiProvider {
  name: string;
  model: string;
  generate(
    input: AiRequest
  ): Promise<{ output: string; usage?: { promptTokens?: number; completionTokens?: number; totalTokens?: number } }>;
}

export function createAiProvider(env: NodeJS.ProcessEnv = process.env): AiProvider | null {
  const apiKey = env.OPENAI_API_KEY;
  const baseUrl = env.AI_BASE_URL || 'https://api.openai.com/v1';
  const model = env.OPENAI_MODEL || 'gpt-4o-mini';
  if (!apiKey) return null;
  return {
    name: env.AI_PROVIDER || 'openai-compatible',
    model,
    async generate(input) {
      const response = await fetch(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          messages: [
            { role: 'system', content: input.prompt },
            { role: 'user', content: input.content }
          ]
        })
      });
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 300);
        throw new Error(`AI provider returned ${response.status}: ${detail}`);
      }
      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
        usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
      };
      const output = data.choices?.[0]?.message?.content;
      if (!output) throw new Error('AI provider returned no content');
      return {
        output,
        usage: data.usage
          ? {
              promptTokens: data.usage.prompt_tokens,
              completionTokens: data.usage.completion_tokens,
              totalTokens: data.usage.total_tokens
            }
          : undefined
      };
    }
  };
}
export { requestSchema };
