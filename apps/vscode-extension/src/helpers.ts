export function encodeBase64(value: string): string {
  return Buffer.from(value, 'utf8').toString('base64');
}
export function decodeBase64(value: string): string {
  return Buffer.from(value, 'base64').toString('utf8');
}
export function formatJson(value: string): string {
  return JSON.stringify(JSON.parse(value), null, 2);
}
export function generateUuid(): string {
  return globalThis.crypto.randomUUID();
}
export function buildCommitMessage(diff: string): string {
  const added = diff.split(/\r?\n/).filter((line) => line.startsWith('+') && !line.startsWith('+++')).length;
  const removed = diff.split(/\r?\n/).filter((line) => line.startsWith('-') && !line.startsWith('---')).length;
  if (!added && !removed) return 'chore: update workspace';
  return `feat: update selected code (${added} additions, ${removed} removals)`;
}
