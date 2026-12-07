import { describe, expect, it } from 'vitest';
import { buildCommitMessage, decodeBase64, encodeBase64, formatJson } from './helpers.js';

describe('CodeKit extension helpers', () => {
  it('round trips base64', () => {
    expect(decodeBase64(encodeBase64('CodeKit'))).toBe('CodeKit');
  });
  it('formats JSON', () => {
    expect(formatJson('{"a":1}')).toBe('{\n  "a": 1\n}');
  });
  it('builds a commit message from a diff', () => {
    expect(buildCommitMessage('+const a = 1\n')).toContain('additions');
  });
});
