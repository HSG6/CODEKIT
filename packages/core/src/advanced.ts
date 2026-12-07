type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

export function jsonToCsv(value: unknown): string {
  if (!Array.isArray(value) || value.length === 0) throw new Error('JSON must be a non-empty array');
  const rows = value as Array<Record<string, unknown>>;
  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const cell = (item: unknown) => {
    const text =
      item === null || item === undefined ? '' : typeof item === 'object' ? JSON.stringify(item) : String(item);
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [columns.map(cell).join(','), ...rows.map((row) => columns.map((column) => cell(row[column])).join(','))].join(
    '\n'
  );
}

export function csvToJson(input: string): JsonValue[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    if (quoted) {
      if (char === '"' && input[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ',') {
      row.push(cell);
      cell = '';
    } else if (char === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else if (char !== '\r') cell += char;
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  if (!rows.length) return [];
  const headers = rows[0].map((header) => header.trim());
  return rows
    .slice(1)
    .filter((values) => values.some(Boolean))
    .map((values) => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])));
}

export function jsonPathGet(value: unknown, path: string): unknown {
  const normalized = path
    .replace(/^\$\.?/, '')
    .replace(/\[(\d+)\]/g, '.$1')
    .replace(/^\./, '');
  if (!normalized) return value;
  return normalized
    .split('.')
    .reduce<unknown>(
      (current, segment) =>
        current === null || current === undefined ? undefined : (current as Record<string, unknown>)[segment],
      value
    );
}

export function jsonPointerGet(value: unknown, pointer: string): unknown {
  if (pointer === '') return value;
  if (!pointer.startsWith('/')) throw new Error('JSON Pointer must start with /');
  return pointer
    .slice(1)
    .split('/')
    .map((segment) => segment.replace(/~1/g, '/').replace(/~0/g, '~'))
    .reduce<unknown>(
      (current, segment) =>
        current === null || current === undefined ? undefined : (current as Record<string, unknown>)[segment],
      value
    );
}

export function applyMergePatch(target: unknown, patch: unknown): JsonValue {
  if (patch === null || typeof patch !== 'object' || Array.isArray(patch)) return patch as JsonValue;
  const base =
    target && typeof target === 'object' && !Array.isArray(target) ? { ...(target as Record<string, JsonValue>) } : {};
  for (const [key, value] of Object.entries(patch as Record<string, unknown>))
    base[key] = value === null ? null : applyMergePatch(base[key], value);
  return base;
}

export function jsonDiff(
  left: unknown,
  right: unknown,
  path = '$'
): Array<{ path: string; kind: 'added' | 'removed' | 'changed'; before?: unknown; after?: unknown }> {
  const leftObject =
    typeof left === 'object' && left !== null && !Array.isArray(left) ? (left as Record<string, unknown>) : null;
  const rightObject =
    typeof right === 'object' && right !== null && !Array.isArray(right) ? (right as Record<string, unknown>) : null;
  if (leftObject && rightObject) {
    const changes: Array<{ path: string; kind: 'added' | 'removed' | 'changed'; before?: unknown; after?: unknown }> =
      [];
    for (const key of [...new Set([...Object.keys(leftObject), ...Object.keys(rightObject)])])
      changes.push(...jsonDiff(leftObject[key], rightObject[key], `${path}.${key}`));
    return changes;
  }
  if (JSON.stringify(left) === JSON.stringify(right)) return [];
  if (left === undefined) return [{ path, kind: 'added', after: right }];
  if (right === undefined) return [{ path, kind: 'removed', before: left }];
  return [{ path, kind: 'changed', before: left, after: right }];
}

export function yamlToJson(input: string): JsonValue {
  const root: Record<string, JsonValue> = {};
  const stack: Array<{ indent: number; value: Record<string, JsonValue> }> = [{ indent: -1, value: root }];
  for (const raw of input.split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    const indent = raw.length - raw.trimStart().length;
    const match = raw.trim().match(/^([^:]+):(?:\s*(.*))?$/);
    if (!match) throw new Error(`Unsupported YAML line: ${raw.trim()}`);
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) stack.pop();
    const parent = stack[stack.length - 1].value;
    const key = match[1].trim().replace(/^['"]|['"]$/g, '');
    const rawValue = (match[2] ?? '').trim();
    if (!rawValue) {
      const child: Record<string, JsonValue> = {};
      parent[key] = child;
      stack.push({ indent, value: child });
    } else if (rawValue.startsWith('[') && rawValue.endsWith(']'))
      parent[key] = rawValue
        .slice(1, -1)
        .split(',')
        .map((item) => parseScalar(item.trim()));
    else if (rawValue.startsWith('{') && rawValue.endsWith('}'))
      parent[key] = Object.fromEntries(
        rawValue
          .slice(1, -1)
          .split(',')
          .map((item) => {
            const [keyName, ...rest] = item.split(':');
            return [keyName.trim(), parseScalar(rest.join(':').trim())];
          })
      );
    else parent[key] = parseScalar(rawValue);
  }
  return root;
}

export function jsonToYaml(value: JsonValue, indent = 0): string {
  const prefix = '  '.repeat(indent);
  if (Array.isArray(value))
    return value
      .map((item) =>
        typeof item === 'object' && item !== null
          ? `${prefix}-\n${jsonToYaml(item, indent + 1)}`
          : `${prefix}- ${formatScalar(item)}`
      )
      .join('\n');
  if (value && typeof value === 'object')
    return Object.entries(value)
      .map(([key, item]) =>
        item && typeof item === 'object' && !Array.isArray(item)
          ? `${prefix}${key}:\n${jsonToYaml(item, indent + 1)}`
          : `${prefix}${key}: ${formatScalar(item)}`
      )
      .join('\n');
  return `${prefix}${formatScalar(value)}`;
}

export function xmlToJson(input: string): JsonValue {
  const clean = input
    .replace(/<\?[\s\S]*?\?>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim();
  const tokens = [...clean.matchAll(/<([^!?/\s][^\s/>]*)([^>]*?)(\/?)>|<\/([^>]+)>|([^<]+)/g)];
  const root: Record<string, JsonValue> = {};
  const stack: Array<{ name: string; value: Record<string, JsonValue> }> = [];
  let current: Record<string, JsonValue> = root;
  for (const token of tokens) {
    const [, opening, attributesText = '', selfClosing = '', closing = '', text = ''] = token;
    if (opening) {
      const child: Record<string, JsonValue> = {};
      const attributes = Object.fromEntries(
        [...attributesText.matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [match[1], match[2]])
      );
      if (Object.keys(attributes).length) child['@attributes'] = attributes;
      current[opening] = child;
      if (!selfClosing) {
        stack.push({ name: opening, value: child });
        current = child;
      }
    } else if (closing) {
      const popped = stack.pop();
      const parent = stack.length ? stack[stack.length - 1].value : root;
      if (popped) {
        const keys = Object.keys(popped.value);
        parent[popped.name] =
          keys.length === 1 && keys[0] === '#text' ? (popped.value['#text'] as JsonValue) : popped.value;
      }
      current = parent;
    } else if (text.trim()) {
      current['#text'] = text.trim();
    }
  }
  return root;
}

export function jsonToXml(value: JsonValue, rootName = 'root'): string {
  const render = (item: JsonValue, name: string): string => {
    if (item === null) return `<${name}/>`;
    if (Array.isArray(item)) return item.map((entry) => render(entry, name)).join('');
    if (typeof item === 'object')
      return `<${name}>${Object.entries(item)
        .map(([key, entry]) => (key === '#text' ? String(entry) : render(entry, key)))
        .join('')}</${name}>`;
    return `<${name}>${escapeXml(String(item))}</${name}>`;
  };
  return `<?xml version="1.0" encoding="UTF-8"?>\n${render(value, rootName)}`;
}

export function tomlToJson(input: string): JsonValue {
  const result: Record<string, JsonValue> = {};
  let section: Record<string, JsonValue> = result;
  for (const raw of input.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const sectionMatch = line.match(/^\[([^\]]+)\]$/);
    if (sectionMatch) {
      const parts = sectionMatch[1].split('.');
      section = result;
      for (const part of parts) {
        const key = part.replace(/["']/g, '');
        section[key] ??= {};
        section = section[key] as Record<string, JsonValue>;
      }
      continue;
    }
    const match = line.match(/^([\w.-]+)\s*=\s*(.+)$/);
    if (!match) throw new Error(`Unsupported TOML line: ${line}`);
    section[match[1]] = parseScalar(match[2]);
  }
  return result;
}

export function jsonToToml(value: JsonValue): string {
  const root =
    value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, JsonValue>) : { value };
  const lines: string[] = [];
  const sections: string[] = [];
  for (const [key, item] of Object.entries(root)) {
    if (item && typeof item === 'object' && !Array.isArray(item)) sections.push(`[${key}]`);
    else lines.push(`${key} = ${formatTomlValue(item)}`);
  }
  for (const [key, item] of Object.entries(root))
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      lines.push('', `[${key}]`);
      for (const [child, childValue] of Object.entries(item)) lines.push(`${child} = ${formatTomlValue(childValue)}`);
    }
  return `${lines.join('\n').trim()}\n`;
}

export function htmlEntityEncode(input: string): string {
  const amp = String.fromCharCode(38);
  return input
    .replace(/&/g, amp + 'amp;')
    .replace(/</g, amp + 'lt;')
    .replace(/>/g, amp + 'gt;')
    .replace(/"/g, amp + 'quot;')
    .replace(/'/g, amp + '#39;');
}
export function htmlEntityDecode(input: string): string {
  return input.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (_, entity: string) => {
    const normalized = entity.toLowerCase();
    if (normalized === 'amp') return '&';
    if (normalized === 'lt') return '<';
    if (normalized === 'gt') return '>';
    if (normalized === 'quot') return '"';
    if (normalized === 'apos') return "'";
    if (normalized === 'nbsp') return '\u00a0';
    const code = normalized.startsWith('#x') ? parseInt(normalized.slice(2), 16) : parseInt(normalized.slice(1), 10);
    return Number.isFinite(code) ? String.fromCodePoint(code) : _;
  });
}

export function buildQuery(
  params: Record<string, string | number | boolean | Array<string | number | boolean>>
): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params))
    for (const item of Array.isArray(value) ? value : [value]) query.append(key, String(item));
  return query.toString();
}
export function parseQuery(input: string): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  for (const [key, value] of new URLSearchParams(input)) (result[key] ??= []).push(value);
  return result;
}

const base32Alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
export function base32Encode(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let bits = '';
  for (const byte of bytes) bits += byte.toString(2).padStart(8, '0');
  while (bits.length % 5) bits += '0';
  let output = '';
  for (let index = 0; index < bits.length; index += 5)
    output += base32Alphabet[Number.parseInt(bits.slice(index, index + 5), 2)];
  while (output.length % 8) output += '=';
  return output;
}
export function base32Decode(input: string): string {
  const clean = input
    .toUpperCase()
    .replace(/=+$/, '')
    .replace(/[^A-Z2-7]/g, '');
  let bits = '';
  for (const char of clean) bits += base32Alphabet.indexOf(char).toString(2).padStart(5, '0');
  const bytes: number[] = [];
  for (let index = 0; index + 8 <= bits.length; index += 8)
    bytes.push(Number.parseInt(bits.slice(index, index + 8), 2));
  return new TextDecoder().decode(new Uint8Array(bytes));
}

export function hexEncode(input: string): string {
  return [...new TextEncoder().encode(input)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
export function hexDecode(input: string): string {
  const clean = input.replace(/\s/g, '');
  if (!/^(?:[0-9a-f]{2})*$/i.test(clean)) throw new Error('Hex input must contain complete byte pairs');
  const bytes = clean.match(/.{2}/g)?.map((byte) => Number.parseInt(byte, 16)) ?? [];
  return new TextDecoder().decode(new Uint8Array(bytes));
}
export function base64UrlEncode(input: string): string {
  return base64EncodeText(input).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function base64UrlDecode(input: string): string {
  const padded = input
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(Math.ceil(input.length / 4) * 4, '=');
  return decodeBase64Text(padded);
}

export function unicodeEscape(input: string): string {
  return [...input].map((char) => `\\u${char.codePointAt(0)!.toString(16).padStart(4, '0')}`).join('');
}
export function unicodeUnescape(input: string): string {
  return input.replace(/\\u\{([\da-f]+)\}|\\u([\da-f]{4})/gi, (_, brace, plain) =>
    String.fromCodePoint(Number.parseInt(brace || plain, 16))
  );
}

export function regexReplace(pattern: string, input: string, replacement: string, flags = 'g'): string {
  return input.replace(new RegExp(pattern, flags), replacement);
}
export function compareSemver(left: string, right: string): -1 | 0 | 1 {
  const parse = (value: string) => {
    const [core, pre = ''] = value.replace(/^v/, '').split('-');
    const parts = core.split('.').map(Number);
    return { parts, pre };
  };
  const a = parse(left);
  const b = parse(right);
  for (let index = 0; index < 3; index += 1) {
    const diff = (a.parts[index] || 0) - (b.parts[index] || 0);
    if (diff) return diff < 0 ? -1 : 1;
  }
  if (a.pre === b.pre) return 0;
  if (!a.pre) return 1;
  if (!b.pre) return -1;
  return a.pre < b.pre ? -1 : 1;
}

export function convertFileSize(bytes: number, unit: 'bytes' | 'kb' | 'mb' | 'gb' | 'tb' = 'mb'): string {
  const factors = { bytes: 1, kb: 1024, mb: 1024 ** 2, gb: 1024 ** 3, tb: 1024 ** 4 };
  const value = bytes / factors[unit];
  return `${Number(value.toFixed(4))} ${unit.toUpperCase()}`;
}
export function formatDuration(milliseconds: number): string {
  const units: Array<[string, number]> = [
    ['d', 86400000],
    ['h', 3600000],
    ['m', 60000],
    ['s', 1000],
    ['ms', 1]
  ];
  return (
    units
      .map(([name, factor]) => {
        const value = Math.floor(milliseconds / factor);
        milliseconds %= factor;
        return value ? `${value}${name}` : '';
      })
      .filter(Boolean)
      .join(' ') || '0ms'
  );
}
export function parseDuration(input: string): number {
  const matches = [...input.trim().matchAll(/(\d+(?:\.\d+)?)\s*(ms|s|m|h|d|w)/gi)];
  if (!matches.length) throw new Error('No duration units found');
  const factors: Record<string, number> = { ms: 1, s: 1000, m: 60000, h: 3600000, d: 86400000, w: 604800000 };
  return matches.reduce((sum, match) => sum + Number(match[1]) * factors[match[2].toLowerCase()], 0);
}

export function passwordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  entropyBits: number;
  issues: string[];
  suggestions: string[];
} {
  const entropy = Math.max(0, password.length) * Math.log2(Math.max(2, new Set(password).size + 26 + 10 + 32));
  const issues: string[] = [];
  if (password.length < 12) issues.push('Use at least 12 characters');
  if (!/[a-z]/.test(password)) issues.push('Add lowercase characters');
  if (!/[A-Z]/.test(password)) issues.push('Add uppercase characters');
  if (!/\d/.test(password)) issues.push('Add digits');
  if (!/[^A-Za-z0-9]/.test(password)) issues.push('Add symbols');
  const score = Math.max(0, Math.min(4, 5 - issues.length)) as 0 | 1 | 2 | 3 | 4;
  return {
    score,
    entropyBits: Math.round(entropy),
    issues,
    suggestions: issues.length
      ? issues.map((issue) => `Consider: ${issue.toLowerCase()}`)
      : ['Use a password manager and do not reuse this password.']
  };
}

export function generateUlid(timestamp = Date.now()): string {
  const time = BigInt(timestamp);
  const binary = time.toString(2).padStart(48, '0');
  let random = '';
  const randomBytes = new Uint8Array(10);
  crypto.getRandomValues(randomBytes);
  for (const byte of randomBytes) random += byte.toString(2).padStart(8, '0');
  const alphabet = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  let output = '';
  for (let index = 0; index < binary.length; index += 5)
    output += alphabet[Number.parseInt(binary.slice(index, index + 5), 2)];
  for (let index = 0; index < random.length; index += 5)
    output += alphabet[Number.parseInt(random.slice(index, index + 5), 2)];
  return output;
}
export async function hmacSha256(key: string, message: string): Promise<string> {
  const encoder = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(key),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(message));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
export function crc32(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, '0');
}

export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
export function markdownSlug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s+/g, '-');
}

export function buildGitCommand(
  action: 'clone' | 'commit' | 'branch' | 'merge' | 'tag',
  options: Record<string, string | boolean>
): string {
  const parts = ['git', action];
  if (action === 'clone' && options.url) parts.push(String(options.url));
  if (action === 'commit' && options.message) parts.push('-m', JSON.stringify(String(options.message)));
  if (action === 'branch' && options.name) parts.push(String(options.name));
  if (action === 'merge' && options.name) parts.push(String(options.name));
  if (action === 'tag') {
    if (options.name) parts.push(String(options.name));
    if (options.annotated && options.message) parts.push('-a', '-m', JSON.stringify(String(options.message)));
  }
  return parts.join(' ');
}
export function diffEnvironment(
  before: string,
  after: string
): Array<{ key: string; before?: string; after?: string; status: 'added' | 'removed' | 'changed' | 'unchanged' }> {
  const parse = (value: string) =>
    Object.fromEntries(
      value
        .split(/\r?\n/)
        .filter((line) => line.trim() && !line.trim().startsWith('#'))
        .map((line) => {
          const index = line.indexOf('=');
          return index < 0 ? [line.trim(), ''] : [line.slice(0, index).trim(), line.slice(index + 1).trim()];
        })
    );
  const a = parse(before);
  const b = parse(after);
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].map((key) =>
    !Object.prototype.hasOwnProperty.call(a, key)
      ? { key, after: b[key], status: 'added' as const }
      : !Object.prototype.hasOwnProperty.call(b, key)
        ? { key, before: a[key], status: 'removed' as const }
        : a[key] === b[key]
          ? { key, before: a[key], after: b[key], status: 'unchanged' as const }
          : { key, before: a[key], after: b[key], status: 'changed' as const }
  );
}

export function httpMethodInfo(method: string): {
  method: string;
  purpose: string;
  safe: boolean;
  idempotent: boolean;
  bodyAllowed: boolean;
} {
  const value = method.toUpperCase();
  const methods: Record<string, { purpose: string; safe: boolean; idempotent: boolean; bodyAllowed: boolean }> = {
    GET: { purpose: 'Retrieve a representation.', safe: true, idempotent: true, bodyAllowed: false },
    POST: { purpose: 'Create or trigger processing.', safe: false, idempotent: false, bodyAllowed: true },
    PUT: { purpose: 'Replace or create a known resource.', safe: false, idempotent: true, bodyAllowed: true },
    PATCH: { purpose: 'Partially update a resource.', safe: false, idempotent: false, bodyAllowed: true },
    DELETE: { purpose: 'Remove a resource.', safe: false, idempotent: true, bodyAllowed: true },
    HEAD: { purpose: 'Retrieve headers without a response body.', safe: true, idempotent: true, bodyAllowed: false },
    OPTIONS: { purpose: 'Describe communication options.', safe: true, idempotent: true, bodyAllowed: true }
  };
  const result = methods[value];
  if (!result) throw new Error(`Unsupported HTTP method: ${method}`);
  return { method: value, ...result };
}
export function mimeTypeLookup(extension: string): string {
  const types: Record<string, string> = {
    html: 'text/html',
    css: 'text/css',
    js: 'text/javascript',
    mjs: 'text/javascript',
    ts: 'text/typescript',
    json: 'application/json',
    xml: 'application/xml',
    yaml: 'application/yaml',
    yml: 'application/yaml',
    toml: 'application/toml',
    csv: 'text/csv',
    md: 'text/markdown',
    svg: 'image/svg+xml',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    gif: 'image/gif',
    webp: 'image/webp',
    avif: 'image/avif',
    ico: 'image/x-icon',
    woff: 'font/woff',
    woff2: 'font/woff2',
    txt: 'text/plain',
    pdf: 'application/pdf',
    zip: 'application/zip',
    wasm: 'application/wasm'
  };
  return types[extension.replace(/^\./, '').toLowerCase()] ?? 'application/octet-stream';
}
export function spdxLicenseLookup(id: string): { id: string; name: string; osiApproved: boolean } {
  const licenses: Record<string, { name: string; osiApproved: boolean }> = {
    MIT: { name: 'MIT License', osiApproved: true },
    'Apache-2.0': { name: 'Apache License 2.0', osiApproved: true },
    'BSD-3-Clause': { name: 'BSD 3-Clause License', osiApproved: true },
    'BSD-2-Clause': { name: 'BSD 2-Clause License', osiApproved: true },
    'GPL-3.0-only': { name: 'GNU General Public License v3.0 only', osiApproved: true },
    'GPL-3.0-or-later': { name: 'GNU General Public License v3.0 or later', osiApproved: true },
    'LGPL-3.0-only': { name: 'GNU Lesser General Public License v3.0 only', osiApproved: true },
    MPL: { name: 'Mozilla Public License 2.0', osiApproved: true },
    ISC: { name: 'ISC License', osiApproved: true },
    Unlicense: { name: 'The Unlicense', osiApproved: true }
  };
  const result = licenses[id];
  if (!result) throw new Error(`Unknown SPDX identifier: ${id}`);
  return { id, ...result };
}
export function parseUserAgent(value: string): {
  browser?: string;
  engine?: string;
  operatingSystem?: string;
  device?: string;
  isBot: boolean;
} {
  const bot = /bot|crawler|spider|slurp|bingpreview/i.test(value);
  const browser =
    /Edg\/([\d.]+)/.exec(value)?.[0] ||
    /Chrome\/([\d.]+)/.exec(value)?.[0] ||
    /Firefox\/([\d.]+)/.exec(value)?.[0] ||
    /Version\/([\d.]+).*Safari/.exec(value)?.[0];
  const engine = /AppleWebKit\/([\d.]+)/.exec(value)?.[1] || /Gecko\/([\d.]+)/.exec(value)?.[1];
  const operatingSystem =
    /Windows NT ([\d.]+)/.exec(value)?.[1] ||
    /Android ([\d.]+)/.exec(value)?.[1] ||
    /Mac OS X ([\d_.]+)/.exec(value)?.[1]?.replace(/_/g, '.') ||
    /Linux/.test(value)
      ? 'Linux'
      : undefined;
  const device = /Mobile|Tablet/i.test(value)
    ? 'Mobile or tablet'
    : /Windows|Macintosh|Linux/.test(value)
      ? 'Desktop'
      : undefined;
  return { browser, engine, operatingSystem, device, isBot: bot };
}
export function buildBookmarklet(code: string): string {
  return `javascript:${encodeURIComponent(code.replace(/\n/g, ''))}`;
}

export function jsonlToJson(input: string): JsonValue[] {
  const entries = input
    .split(/\r?\n/)
    .map((line, index) => ({ line: line.trim(), lineNumber: index + 1 }))
    .filter((entry) => entry.line.length > 0);
  return entries.map((entry) => {
    try {
      return JSON.parse(entry.line) as JsonValue;
    } catch (reason) {
      const detail = reason instanceof Error ? reason.message : 'Invalid JSON';
      throw new Error(`Invalid JSON on line ${entry.lineNumber}: ${detail}`);
    }
  });
}

export function jsonToJsonl(value: unknown): string {
  if (!Array.isArray(value)) throw new Error('JSON Lines output requires an array');
  return value.map((entry) => JSON.stringify(entry)).join('\n');
}

export function escapeJsonString(input: string): string {
  return JSON.stringify(input).slice(1, -1);
}

export function unescapeJsonString(input: string): string {
  try {
    const parsed = JSON.parse(`"${input}"`) as unknown;
    if (typeof parsed !== 'string') throw new Error('Expected a string');
    return parsed;
  } catch {
    throw new Error('Input must contain valid JSON string escape sequences');
  }
}

const romanValues: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

export function numberToRoman(value: number): string {
  if (!Number.isInteger(value) || value < 1 || value > 3999)
    throw new Error('Roman numerals support integers from 1 to 3999');
  const table: Array<[number, string]> = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I']
  ];
  let remaining = value;
  let result = '';
  for (const [amount, symbol] of table) {
    while (remaining >= amount) {
      result += symbol;
      remaining -= amount;
    }
  }
  return result;
}

export function romanToNumber(input: string): number {
  const normalized = input.trim().toUpperCase();
  if (!/^(?=.)M{0,4}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(normalized))
    throw new Error('Invalid Roman numeral');
  let result = 0;
  for (let index = 0; index < normalized.length; index += 1) {
    const current = romanValues[normalized[index]];
    const next = romanValues[normalized[index + 1]] ?? 0;
    result += current < next ? -current : current;
  }
  return result;
}

export function validateLuhn(input: string): { valid: boolean; digits: string; checksum: number } {
  const digits = input.replace(/[\s-]/g, '');
  if (!/^\d{12,19}$/.test(digits)) throw new Error('Luhn input must contain 12 to 19 digits');
  let checksum = 0;
  let double = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    checksum += digit;
    double = !double;
  }
  return { valid: checksum % 10 === 0, digits, checksum };
}

export function validateIsbn(input: string): { valid: boolean; isbn: string; format: 'ISBN-10' | 'ISBN-13' } {
  const isbn = input.replace(/[\s-]/g, '').toUpperCase();
  if (isbn.length === 10) {
    if (!/^\d{9}[\dX]$/.test(isbn)) throw new Error('Invalid ISBN-10 format');
    const sum = [...isbn].reduce(
      (total, character, index) => total + (character === 'X' ? 10 : Number(character)) * (10 - index),
      0
    );
    return { valid: sum % 11 === 0, isbn, format: 'ISBN-10' };
  }
  if (isbn.length === 13) {
    if (!/^\d{13}$/.test(isbn)) throw new Error('Invalid ISBN-13 format');
    const sum = [...isbn].reduce((total, character, index) => total + Number(character) * (index % 2 === 0 ? 1 : 3), 0);
    return { valid: sum % 10 === 0, isbn, format: 'ISBN-13' };
  }
  throw new Error('ISBN must contain 10 or 13 characters');
}

export function validateIpv4(input: string): { valid: boolean; octets: number[]; normalized: string } {
  const parts = input.trim().split('.');
  const octets = parts.map((part) => (/^\d{1,3}$/.test(part) ? Number(part) : Number.NaN));
  const valid = parts.length === 4 && octets.every((octet) => Number.isInteger(octet) && octet >= 0 && octet <= 255);
  return { valid, octets: valid ? octets : [], normalized: valid ? octets.join('.') : '' };
}

export function normalizeMacAddress(input: string): { valid: boolean; normalized: string } {
  const hexadecimal = input.trim().replace(/[^0-9a-f]/gi, '');
  if (!/^[0-9a-f]{12}$/i.test(hexadecimal)) return { valid: false, normalized: '' };
  return { valid: true, normalized: hexadecimal.toUpperCase().match(/.{2}/g)!.join(':') };
}

export function unixPermissionsToSymbolic(octal: string): { octal: string; symbolic: string; command: string } {
  const normalized = octal.trim().replace(/^0o/, '');
  if (!/^[0-7]{3,4}$/.test(normalized)) throw new Error('Permissions must use a 3 or 4 digit octal value');
  const digits = normalized.split('').map(Number);
  const permissionBits = digits.slice(-3);
  const symbolic = permissionBits
    .map((digit) => `${digit & 4 ? 'r' : '-'}${digit & 2 ? 'w' : '-'}${digit & 1 ? 'x' : '-'}`)
    .join('');
  return { octal: normalized, symbolic, command: `chmod ${normalized} file` };
}

export function redactSensitiveText(input: string): {
  text: string;
  count: number;
  categories: Record<string, number>;
} {
  let text = input;
  let count = 0;
  const categories: Record<string, number> = {};
  const apply = (category: string, pattern: RegExp, replacement: (match: string) => string) => {
    let matches = 0;
    text = text.replace(pattern, (match) => {
      matches += 1;
      count += 1;
      return replacement(match);
    });
    if (matches) categories[category] = matches;
  };
  apply('bearer-token', /\bBearer\s+[A-Za-z0-9._~+/=-]+/gi, () => 'Bearer [REDACTED]');
  apply(
    'secret-value',
    /((?:api[_-]?key|access[_-]?token|secret|password)\s*[:=]\s*)([^\s,;]+)/gi,
    (match) => `${match.replace(/([:=]\s*)[^\s,;]+$/, '$1[REDACTED]')}`
  );
  apply(
    'email',
    /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
    (match) => `${match[0]}***@${match.slice(match.indexOf('@') + 1)}`
  );
  apply('long-number', /\b(?:\d[ -]*?){13,19}\b/g, () => '[REDACTED_NUMBER]');
  return { text, count, categories };
}

function parseScalar(value: string): JsonValue {
  const normalized = value.trim().replace(/^['"]|['"]$/g, '');
  if (normalized === 'true') return true;
  if (normalized === 'false') return false;
  if (normalized === 'null') return null;
  if (/^-?\d+(\.\d+)?$/.test(normalized)) return Number(normalized);
  return normalized;
}
function formatScalar(value: JsonValue): string {
  if (typeof value === 'string' && (/[:#{}&*?|<>=!%@`"']/.test(value) || value.includes('[') || value.includes(']')))
    return JSON.stringify(value);
  return String(value);
}
function formatTomlValue(value: JsonValue): string {
  if (typeof value === 'string') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(formatTomlValue).join(', ')}]`;
  return String(value);
}
function escapeXml(value: string): string {
  const amp = String.fromCharCode(38);
  return value
    .replace(/&/g, amp + 'amp;')
    .replace(/</g, amp + 'lt;')
    .replace(/>/g, amp + 'gt;');
}
function base64EncodeText(input: string): string {
  return btoa(String.fromCharCode(...new TextEncoder().encode(input)));
}
function decodeBase64Text(input: string): string {
  return new TextDecoder().decode(Uint8Array.from(atob(input), (char) => char.charCodeAt(0)));
}
