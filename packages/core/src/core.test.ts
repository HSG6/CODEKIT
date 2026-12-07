import { describe, expect, it } from 'vitest';
import {
  formatJson,
  minifyJson,
  validateJson,
  formatXml,
  formatCss,
  minifyCss,
  formatJavaScript,
  countLines,
  base64Encode,
  base64Decode,
  urlEncode,
  urlDecode,
  decodeJwt,
  timestampConverter,
  unifiedDiff
} from './formatters';
import { contrastRatio, generatePalette, hexToRgb, optimizeSvg, svgToJsx, wcagGrades } from './design';
import { scanSecrets, validateEnv, safeRemoteUrl } from './security';
import { buildCurl, buildGitignore } from './git';

describe('code utilities', () => {
  it('formats and validates JSON', () => {
    expect(formatJson('{"a":1}')).toBe('{\n  "a": 1\n}');
    expect(minifyJson('{ "a": 1 }')).toBe('{"a":1}');
    expect(validateJson('{"a":1}').valid).toBe(true);
    expect(validateJson('{broken').valid).toBe(false);
  });
  it('formats structured documents', () => {
    expect(formatXml('<a><b>c</b></a>')).toContain('  <b>');
    expect(formatCss('.a { color: red; }')).toContain('color:red');
    expect(minifyCss('.a { color: red; }')).toBe('.a{color:red}');
    expect(formatJavaScript('const a=1;')).toContain('const a=1;');
  });
  it('encodes and decodes data locally', () => {
    expect(base64Decode(base64Encode('CodeKit'))).toBe('CodeKit');
    expect(urlDecode(urlEncode('a b&c'))).toBe('a b&c');
    expect(countLines('a\n\nb').total).toBe(3);
  });
  it('decodes JWT without claiming verification', () => {
    const result = decodeJwt('eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.signature');
    expect(result.payload.sub).toBe('1');
    expect(result.verified).toBe(false);
  });
  it('converts timestamps', () => {
    expect(timestampConverter('0')?.iso).toBe('1970-01-01T00:00:00.000Z');
    expect(timestampConverter('invalid')).toBeNull();
  });
  it('creates a real unified diff', () => {
    const diff = unifiedDiff('one\ntwo', 'one\nthree');
    expect(diff).toContain('-two');
    expect(diff).toContain('+three');
    expect(diff).toContain('1 additions, 1 removals');
  });
});

describe('design utilities', () => {
  it('calculates accessible contrast', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21);
    expect(wcagGrades(4.5).aa).toBe(true);
    expect(hexToRgb('#245c49')).toEqual({ r: 36, g: 92, b: 73 });
    expect(generatePalette('#245c49')).toHaveLength(8);
  });
  it('converts SVG to React attributes', () => {
    expect(svgToJsx('<path stroke-width="2" />')).toContain('strokeWidth="2"');
    expect(optimizeSvg('<!-- x --><svg> <path /> </svg>')).toBe('<svg><path/></svg>');
  });
});

describe('security utilities', () => {
  it('finds common secret patterns', () => {
    const findings = scanSecrets('AWS_ACCESS_KEY_ID=AKIA1234567890ABCDEF\nnormal=true');
    expect(findings.some((item) => item.type === 'AWS Access Key')).toBe(true);
  });
  it('validates environment syntax and flags sensitive keys', () => {
    const result = validateEnv('API_TOKEN=secret\nBAD LINE');
    expect(result.valid).toBe(false);
    expect(result.variables[0].sensitive).toBe(true);
  });
  it('blocks private and local proxy targets', () => {
    expect(safeRemoteUrl('http://127.0.0.1').valid).toBe(false);
    expect(safeRemoteUrl('http://localhost:3000').valid).toBe(false);
    expect(safeRemoteUrl('https://example.com').valid).toBe(true);
  });
});

describe('project helpers', () => {
  it('generates gitignore and curl output', () => {
    expect(buildGitignore('node')).toContain('node_modules/');
    expect(buildCurl('https://example.com', 'GET', { Accept: 'application/json' })).toContain(
      "curl -X GET 'https://example.com'"
    );
  });
});
