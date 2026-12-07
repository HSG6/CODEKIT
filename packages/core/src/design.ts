export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const normalized = hex.replace('#', '');
  const value =
    normalized.length === 3
      ? normalized
          .split('')
          .map((c) => c + c)
          .join('')
      : normalized;
  if (!/^[0-9a-f]{6}$/i.test(value)) return null;
  return { r: parseInt(value.slice(0, 2), 16), g: parseInt(value.slice(2, 4), 16), b: parseInt(value.slice(4, 6), 16) };
}

export function rgbToHex(r: number, g: number, b: number): string {
  return `#${[r, g, b]
    .map((value) =>
      Math.max(0, Math.min(255, Math.round(value)))
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`;
}

export function relativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const channel = (value: number) => {
    const normalized = value / 255;
    return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
}

export function contrastRatio(foreground: string, background: string): number {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

export function wcagGrades(ratio: number): { normal: boolean; large: boolean; aa: boolean; aaa: boolean } {
  return { normal: ratio >= 4.5, large: ratio >= 3, aa: ratio >= 4.5, aaa: ratio >= 7 };
}

export function generatePalette(base: string): string[] {
  const rgb = hexToRgb(base);
  if (!rgb) return [];
  return [0.82, 0.62, 0.42, 0.22, -0.22, -0.42, -0.62, -0.82].map((factor) => {
    const target = factor >= 0 ? 255 : 0;
    const amount = Math.abs(factor);
    return rgbToHex(
      rgb.r + (target - rgb.r) * amount,
      rgb.g + (target - rgb.g) * amount,
      rgb.b + (target - rgb.b) * amount
    );
  });
}

export function optimizeSvg(input: string): string {
  return input
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+\/>/g, '/>')
    .replace(/>\s+</g, '><')
    .trim();
}

export function svgToJsx(input: string): string {
  return optimizeSvg(input)
    .replace(/class=/g, 'className=')
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/fill-rule=/g, 'fillRule=')
    .replace(/clip-rule=/g, 'clipRule=')
    .replace(/viewBox=/g, 'viewBox=');
}
