export function formatJson(input: string, indent = 2): string {
  return JSON.stringify(JSON.parse(input), null, indent);
}

export function minifyJson(input: string): string {
  return JSON.stringify(JSON.parse(input));
}

export function validateJson(input: string): { valid: boolean; error?: string; count?: number } {
  try {
    const parsed = JSON.parse(input) as unknown;
    const count = Array.isArray(parsed) ? parsed.length : Object.keys(parsed as object).length;
    return { valid: true, count };
  } catch (error) {
    return { valid: false, error: error instanceof Error ? error.message : 'Invalid JSON' };
  }
}

export function formatXml(input: string): string {
  const tokens = input.replace(/>\s*</g, '><').replace(/</g, '\n<').split('\n');
  let depth = 0;
  return tokens
    .map((token) => {
      const text = token.trim();
      if (!text) return '';
      if (/^<\?/.test(text) || /^<!/.test(text)) return text;
      const closing = /^<\//.test(text);
      const selfClosing = /\/>$/.test(text);
      const name = text.replace(/^<\/?/, '').replace(/[>?].*$/, '');
      if (closing) depth = Math.max(0, depth - 1);
      const result = `${'  '.repeat(depth)}${text}`;
      if (!closing && !selfClosing && !/^<\//.test(text)) depth += 1;
      if (!name && depth > 0) depth -= 1;
      return result;
    })
    .filter(Boolean)
    .join('\n');
}

export function formatYaml(input: string): string {
  const lines = input.split(/\r?\n/);
  return lines
    .map((line) => {
      const match = line.match(/^(\s*)([^:#]+):(?:\s*(.*))?$/);
      if (!match) return line.trimEnd();
      const [, indent, key, value = ''] = match;
      return `${indent}${key.trim()}:${value ? ` ${value.trim()}` : ''}`;
    })
    .join('\n');
}

export function formatToml(input: string): string {
  return input
    .split(/\r?\n/)
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return trimmed;
      const match = trimmed.match(/^([A-Za-z0-9_.-]+)\s*=\s*(.+)$/);
      if (!match) return trimmed;
      return `${match[1]} = ${match[2].trim()}`;
    })
    .join('\n');
}

export function formatHtml(input: string): string {
  const blocks = input.replace(/>\s*</g, '><').split(/(?=<)|(?<=>)/);
  let depth = 0;
  const voidTags = new Set([
    'area',
    'base',
    'br',
    'col',
    'embed',
    'hr',
    'img',
    'input',
    'link',
    'meta',
    'param',
    'source',
    'track',
    'wbr'
  ]);
  return blocks
    .map((raw) => {
      const token = raw.trim();
      if (!token) return '';
      const tag = token.match(/^<\/?([A-Za-z0-9-]+)/)?.[1]?.toLowerCase();
      if (!tag) return token;
      const closing = token.startsWith('</');
      const selfClosing = token.endsWith('/>') || voidTags.has(tag);
      if (closing) depth = Math.max(0, depth - 1);
      const result = `${'  '.repeat(depth)}${token}`;
      if (!closing && !selfClosing) depth += 1;
      return result;
    })
    .filter(Boolean)
    .join('\n');
}

export function formatCss(input: string): string {
  return input
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replace(/;\}/g, '}')
    .replace(/\n\s*/g, '\n')
    .replace(/\{/g, '{\n  ')
    .replace(/\}/g, '\n}\n')
    .replace(/\n\s*\n/g, '\n')
    .trim();
}

export function minifyCss(input: string): string {
  return input
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

export function formatJavaScript(input: string): string {
  let indent = 0;
  let output = '';
  let inString: string | null = null;
  let escaped = false;
  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    const next = input[i + 1];
    if (inString) {
      output += char;
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === inString) inString = null;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') {
      inString = char;
      output += char;
    } else if (char === '{' || char === '[' || char === '(') {
      indent += 1;
      output += `${char}\n${'  '.repeat(indent)}`;
    } else if (char === '}' || char === ']' || char === ')') {
      indent = Math.max(0, indent - 1);
      output = output.replace(/\s+$/, '');
      output += `\n${'  '.repeat(indent)}${char}`;
    } else if (char === ';' && next !== ')') {
      output += ';\n';
    } else if (char === '\n') {
      output = output.replace(/\s+$/, '');
    } else {
      output += char;
    }
  }
  return output.replace(/\n\s*\n/g, '\n').trim();
}

export function minifyJavaScript(input: string): string {
  return input
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|\s)\/\/.*$/gm, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}();,:])\s*/g, '$1')
    .trim();
}

export function formatSql(input: string): string {
  return input
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ', ')
    .replace(
      /\b(SELECT|FROM|WHERE|LEFT JOIN|RIGHT JOIN|INNER JOIN|OUTER JOIN|GROUP BY|ORDER BY|HAVING|LIMIT|VALUES|SET|INSERT INTO|UPDATE|DELETE FROM)\b/gi,
      '\n$1'
    )
    .replace(/\n\s+/g, '\n')
    .trim();
}

export function countLines(input: string): { total: number; nonEmpty: number; characters: number; words: number } {
  const lines = input.split(/\r?\n/);
  return {
    total: lines.length,
    nonEmpty: lines.filter((line) => line.trim().length > 0).length,
    characters: input.length,
    words: input.trim() ? input.trim().split(/\s+/).length : 0
  };
}

export function explainRegex(pattern: string): string {
  const notes: string[] = [];
  if (pattern.startsWith('^')) notes.push('`^` anchors the match at the start of the input.');
  if (pattern.endsWith('$')) notes.push('`$` anchors the match at the end of the input.');
  if (pattern.includes('\\b')) notes.push('`\\b` matches a word boundary.');
  if (pattern.includes('\\d')) notes.push('`\\d` matches one digit from 0–9.');
  if (pattern.includes('\\w')) notes.push('`\\w` matches a word character (letters, digits, or underscore).');
  if (pattern.includes('\\s')) notes.push('`\\s` matches whitespace.');
  if (pattern.includes('.')) notes.push('`.` matches any character except a line break.');
  const classes = [...pattern.matchAll(/\[([^\]]+)\]/g)].map((match) => match[1]);
  if (classes.length) notes.push(`Character classes: ${classes.map((value) => `\`[${value}]\``).join(', ')}.`);
  const groups = [...pattern.matchAll(/\((?!\?)/g)].length;
  if (groups) notes.push(`${groups} capturing group${groups === 1 ? '' : 's'} detected.`);
  if (/\*|\+|\?/.test(pattern)) notes.push('Quantifiers (`*`, `+`, `?`) repeat the preceding expression.');
  if (pattern.includes('|')) notes.push('Alternation (`|`) separates possible expression branches.');
  if (pattern.includes('(?:'))
    notes.push('Non-capturing groups `(?:...)` organize expressions without creating a match group.');
  return notes.length
    ? notes.map((note, index) => `${index + 1}. ${note}`).join('\n')
    : 'No common regex constructs were recognized. Review the expression directly.';
}

export function unifiedDiff(original: string, updated: string): string {
  const left = original.split(/\r?\n/);
  const right = updated.split(/\r?\n/);
  if (left.length > 2000 || right.length > 2000) throw new Error('Diff input is limited to 2,000 lines per side');
  const table = Array.from({ length: left.length + 1 }, () => new Uint16Array(right.length + 1));
  for (let i = left.length - 1; i >= 0; i -= 1) {
    for (let j = right.length - 1; j >= 0; j -= 1) {
      table[i][j] = left[i] === right[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const operations: Array<{ kind: ' ' | '-' | '+'; value: string }> = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] === right[j]) {
      operations.push({ kind: ' ', value: left[i] });
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      operations.push({ kind: '-', value: left[i] });
      i += 1;
    } else {
      operations.push({ kind: '+', value: right[j] });
      j += 1;
    }
  }
  while (i < left.length) {
    operations.push({ kind: '-', value: left[i] });
    i += 1;
  }
  while (j < right.length) {
    operations.push({ kind: '+', value: right[j] });
    j += 1;
  }
  const removed = operations.filter((item) => item.kind === '-').length;
  const added = operations.filter((item) => item.kind === '+').length;
  return `--- original\n+++ updated\n@@ -1,${left.length} +1,${right.length} @@\n${operations.map((item) => `${item.kind}${item.value}`).join('\n')}\n\nSummary: ${added} additions, ${removed} removals`;
}

export function codeStats(input: string): {
  lines: number;
  characters: number;
  words: number;
  bytes: number;
  readingMinutes: number;
} {
  const counted = countLines(input);
  return {
    ...counted,
    lines: counted.total,
    bytes: new TextEncoder().encode(input).length,
    readingMinutes: Math.max(1, Math.ceil(counted.words / 200))
  };
}

export function base64Encode(input: string): string {
  return btoa(unescape(encodeURIComponent(input)));
}

export function base64Decode(input: string): string {
  return decodeURIComponent(escape(atob(input.replace(/\s/g, ''))));
}

export function urlEncode(input: string): string {
  return encodeURIComponent(input);
}

export function urlDecode(input: string): string {
  return decodeURIComponent(input);
}

export function generateUuid(): string {
  return crypto.randomUUID();
}

export function decodeJwt(token: string): {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  verified: false;
} {
  const parts = token.trim().split('.');
  if (parts.length !== 3) throw new Error('JWT must contain three dot-separated segments');
  const decode = (value: string) => {
    const normalized = value
      .replace(/-/g, '+')
      .replace(/_/g, '/')
      .padEnd(Math.ceil(value.length / 4) * 4, '=');
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(normalized), (c) => c.charCodeAt(0)))) as Record<
      string,
      unknown
    >;
  };
  return { header: decode(parts[0]), payload: decode(parts[1]), signature: parts[2], verified: false };
}

export function timestampConverter(
  input: string
): { iso: string; utc: string; local: string; epochSeconds: number } | null {
  const trimmed = input.trim();
  const date = /^\d+$/.test(trimmed) ? new Date(Number(trimmed) * 1000) : new Date(trimmed);
  if (Number.isNaN(date.getTime())) return null;
  return {
    iso: date.toISOString(),
    utc: date.toUTCString(),
    local: date.toString(),
    epochSeconds: Math.floor(date.getTime() / 1000)
  };
}

export function hashText(input: string, algorithm: 'SHA-256' | 'SHA-1' | 'SHA-512' = 'SHA-256'): Promise<string> {
  return crypto.subtle
    .digest(algorithm, new TextEncoder().encode(input))
    .then((buffer) => [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, '0')).join(''));
}
