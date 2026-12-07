export function buildGitignore(language: string, ide = true): string {
  const languageRules: Record<string, string[]> = {
    node: ['node_modules/', 'dist/', 'coverage/', '.env', '.env.*', '!.env.example'],
    python: ['__pycache__/', '*.py[cod]', '.venv/', '.pytest_cache/'],
    java: ['*.class', 'target/'],
    rust: ['target/', '**/*.rs.bk'],
    go: ['*.exe', '*.test', 'bin/']
  };
  const rules = [...(languageRules[language] ?? []), ...(ide ? ['.idea/', '.vscode/', '.DS_Store'] : [])];
  return `# CodeKit generated .gitignore\n${rules.join('\n')}\n`;
}

export function buildDockerCompose(service: string, image: string, port: number): string {
  return `services:\n  ${service}:\n    image: ${image}\n    ports:\n      - "${port}:${port}"\n    restart: unless-stopped\n`;
}

export function buildCurl(url: string, method: string, headers: Record<string, string>, body?: string): string {
  const parts = [`curl -X ${method.toUpperCase()} '${url.replace(/'/g, "'\\''")}'`];
  for (const [key, value] of Object.entries(headers)) parts.push(`-H '${key}: ${value.replace(/'/g, "'\\''")}'`);
  if (body) parts.push(`--data-raw '${body.replace(/'/g, "'\\''")}'`);
  return parts.join(' \\\n  ');
}
