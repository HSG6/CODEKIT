export interface SecretFinding {
  type: string;
  severity: 'high' | 'medium' | 'low';
  line: number;
  match: string;
}

const secretRules: Array<{ type: string; severity: SecretFinding['severity']; pattern: RegExp }> = [
  { type: 'AWS Access Key', severity: 'high', pattern: /\bAKIA[0-9A-Z]{16}\b/g },
  { type: 'Private key', severity: 'high', pattern: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g },
  { type: 'GitHub token', severity: 'high', pattern: /\bgh[pousr]_[A-Za-z0-9]{30,}\b/g },
  { type: 'Slack token', severity: 'medium', pattern: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g },
  {
    type: 'Generic API key',
    severity: 'medium',
    pattern: /\b(?:api[_-]?key|secret|token)\s*[:=]\s*["'][^"']{12,}["']/gi
  }
];

export function scanSecrets(content: string): SecretFinding[] {
  const findings: SecretFinding[] = [];
  content.split(/\r?\n/).forEach((line, index) => {
    for (const rule of secretRules) {
      rule.pattern.lastIndex = 0;
      if (rule.pattern.test(line)) {
        findings.push({ type: rule.type, severity: rule.severity, line: index + 1, match: line.trim().slice(0, 100) });
      }
    }
  });
  return findings;
}

export function validateEnv(content: string): {
  valid: boolean;
  variables: Array<{ key: string; value: string; sensitive: boolean }>;
  errors: string[];
} {
  const variables: Array<{ key: string; value: string; sensitive: boolean }> = [];
  const errors: string[] = [];
  content.split(/\r?\n/).forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const match = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!match) {
      errors.push(`Line ${index + 1}: expected KEY=value`);
      return;
    }
    variables.push({
      key: match[1],
      value: match[2].replace(/^['"]|['"]$/g, ''),
      sensitive: /secret|token|password|key|credential/i.test(match[1])
    });
  });
  return { valid: errors.length === 0, variables, errors };
}

export function analyzeSecurityHeaders(
  headers: Record<string, string>
): Array<{ name: string; present: boolean; severity: 'critical' | 'high' | 'medium' | 'info'; guidance: string }> {
  const checks = [
    ['content-security-policy', 'critical', 'Define a restrictive Content-Security-Policy.'],
    ['strict-transport-security', 'high', 'Enable HTTPS and HSTS in production.'],
    ['x-content-type-options', 'medium', 'Set X-Content-Type-Options to nosniff.'],
    ['x-frame-options', 'medium', 'Prevent unauthorized framing with DENY or SAMEORIGIN.'],
    ['referrer-policy', 'low', 'Limit referrer information leakage.'],
    ['permissions-policy', 'low', 'Restrict access to sensitive browser capabilities.']
  ] as const;
  return checks.map(([name, severity, guidance]) => ({
    name,
    present: Object.keys(headers).some((key) => key.toLowerCase() === name),
    severity: severity === 'low' ? 'info' : severity,
    guidance
  }));
}

export function safeRemoteUrl(value: string): { valid: boolean; reason?: string } {
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol))
      return { valid: false, reason: 'Only HTTP and HTTPS URLs are allowed' };
    const host = url.hostname.toLowerCase();
    if (host === 'localhost' || host === '::1' || host.endsWith('.localhost'))
      return { valid: false, reason: 'Local hosts are blocked' };
    if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host) || /^169\.254\./.test(host))
      return { valid: false, reason: 'Private IP ranges are blocked' };
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(host)) return { valid: false, reason: 'Private IP ranges are blocked' };
    return { valid: true };
  } catch {
    return { valid: false, reason: 'Invalid URL' };
  }
}
