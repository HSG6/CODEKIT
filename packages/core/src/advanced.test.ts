import { describe, expect, it } from 'vitest';
import {
  jsonToCsv,
  csvToJson,
  jsonPathGet,
  jsonPointerGet,
  applyMergePatch,
  jsonDiff,
  yamlToJson,
  jsonToYaml,
  xmlToJson,
  jsonToXml,
  tomlToJson,
  jsonToToml,
  htmlEntityEncode,
  htmlEntityDecode,
  buildQuery,
  parseQuery,
  base32Encode,
  base32Decode,
  hexEncode,
  hexDecode,
  base64UrlEncode,
  base64UrlDecode,
  unicodeEscape,
  unicodeUnescape,
  compareSemver,
  formatDuration,
  parseDuration,
  passwordStrength,
  generateUlid,
  crc32,
  slugify,
  markdownSlug,
  buildGitCommand,
  diffEnvironment,
  httpMethodInfo,
  mimeTypeLookup,
  spdxLicenseLookup,
  parseUserAgent,
  buildBookmarklet,
  jsonlToJson,
  jsonToJsonl,
  escapeJsonString,
  unescapeJsonString,
  numberToRoman,
  romanToNumber,
  validateLuhn,
  validateIsbn,
  validateIpv4,
  normalizeMacAddress,
  unixPermissionsToSymbolic,
  redactSensitiveText
} from './advanced';

describe('advanced developer utilities', () => {
  it('converts JSON and CSV records', () => {
    const csv = jsonToCsv([{ name: 'CodeKit', active: true }]);
    expect(csv).toContain('name,active');
    expect(csvToJson(csv)[0]).toEqual({ name: 'CodeKit', active: 'true' });
  });
  it('queries JSON with paths and pointers', () => {
    const value = { user: { name: 'HSG6' } };
    expect(jsonPathGet(value, '$.user.name')).toBe('HSG6');
    expect(jsonPointerGet(value, '/user/name')).toBe('HSG6');
  });
  it('applies merge patches and detects differences', () => {
    expect(applyMergePatch({ a: 1, b: 2 }, { b: null, c: 3 })).toEqual({ a: 1, b: null, c: 3 });
    expect(jsonDiff({ a: 1 }, { a: 2 })[0].kind).toBe('changed');
  });
  it('converts configuration formats', () => {
    expect(yamlToJson('name: CodeKit\nnested:\n  active: true')).toEqual({ name: 'CodeKit', nested: { active: true } });
    expect(jsonToYaml({ name: 'CodeKit' })).toContain('name: CodeKit');
    expect(tomlToJson('[app]\nname="CodeKit"')).toEqual({ app: { name: 'CodeKit' } });
    expect(jsonToToml({ app: { name: 'CodeKit' } })).toContain('[app]');
    expect(jsonToXml({ project: { name: 'CodeKit' } })).toContain('<name>CodeKit</name>');
    expect(xmlToJson('<project><name>CodeKit</name></project>')).toEqual({ project: { name: 'CodeKit' } });
  });
  it('encodes and decodes web-safe values', () => {
    expect(htmlEntityDecode(htmlEntityEncode('<CodeKit & more>'))).toBe('<CodeKit & more>');
    expect(parseQuery(buildQuery({ tag: ['one', 'two'] }))).toEqual({ tag: ['one', 'two'] });
    expect(base32Decode(base32Encode('CodeKit'))).toBe('CodeKit');
    expect(hexDecode(hexEncode('CodeKit'))).toBe('CodeKit');
    expect(base64UrlDecode(base64UrlEncode('CodeKit?/'))).toBe('CodeKit?/');
    expect(unicodeUnescape(unicodeEscape('مرحبا'))).toBe('مرحبا');
  });
  it('compares versions and parses durations', () => {
    expect(compareSemver('2.1.0', '2.0.9')).toBe(1);
    expect(formatDuration(5400000)).toBe('1h 30m');
    expect(parseDuration('1h 30m')).toBe(5400000);
  });
  it('assesses passwords and generates identifiers', () => {
    expect(passwordStrength('short').score).toBeLessThan(4);
    expect(passwordStrength('CorrectHorseBatteryStaple!42').score).toBe(4);
    expect(generateUlid()).toHaveLength(26);
    expect(crc32('CodeKit')).toHaveLength(8);
  });
  it('converts JSON Lines and escaped strings', () => {
    expect(jsonlToJson('{"id":1}\n{"id":2}')).toEqual([{ id: 1 }, { id: 2 }]);
    expect(jsonToJsonl([{ id: 1 }, { id: 2 }])).toBe('{"id":1}\n{"id":2}');
    expect(unescapeJsonString(escapeJsonString('line\n"quoted"'))).toBe('line\n"quoted"');
  });
  it('converts and validates common identifiers', () => {
    expect(numberToRoman(1994)).toBe('MCMXCIV');
    expect(romanToNumber('MCMXCIV')).toBe(1994);
    expect(validateLuhn('4111 1111 1111 1111').valid).toBe(true);
    expect(validateIsbn('978-0-306-40615-7').valid).toBe(true);
    expect(validateIpv4('192.168.1.10').valid).toBe(true);
    expect(normalizeMacAddress('00-1a-2b-3c-4d-5e').normalized).toBe('00:1A:2B:3C:4D:5E');
    expect(unixPermissionsToSymbolic('754').symbolic).toBe('rwxr-xr--');
  });
  it('redacts common sensitive values locally', () => {
    const result = redactSensitiveText('Authorization: Bearer abc.def API_KEY=secret user@example.com');
    expect(result.text).not.toContain('abc.def');
    expect(result.text).not.toContain('secret');
    expect(result.count).toBeGreaterThanOrEqual(3);
  });
  it('builds project and protocol helpers', () => {
    expect(slugify('Hello, CodeKit!')).toBe('hello-codekit');
    expect(markdownSlug('Hello CodeKit')).toBe('hello-codekit');
    expect(buildGitCommand('commit', { message: 'test' })).toBe('git commit -m "test"');
    expect(diffEnvironment('A=1', 'A=2\nB=3')[1].status).toBe('added');
    expect(httpMethodInfo('get').safe).toBe(true);
    expect(mimeTypeLookup('webp')).toBe('image/webp');
    expect(spdxLicenseLookup('MIT').osiApproved).toBe(true);
    expect(parseUserAgent('Mozilla/5.0 Chrome/120.0.0.0').isBot).toBe(false);
    expect(buildBookmarklet('alert(1)')).toContain('javascript:');
  });
});
