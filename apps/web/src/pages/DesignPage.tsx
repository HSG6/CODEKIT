import { useState } from 'react';
import { useLocale } from '../i18n';
import { Check, Contrast, Copy, Palette, Sparkles } from 'lucide-react';
import { PageHeader, Output } from '../components/CodeWorkspace';
import { CopyButton } from '../components/CopyButton';
import { contrastRatio, generatePalette, hexToRgb, optimizeSvg, svgToJsx, wcagGrades } from '@codekit/core';

export function DesignPage({ mode = 'color-palette' }: { mode?: string }) {
  if (mode === 'contrast-checker') return <ContrastTool />;
  if (mode === 'gradient-builder') return <GradientTool />;
  if (mode === 'svg-optimizer') return <SvgTool convert={false} />;
  if (mode === 'svg-to-jsx') return <SvgTool convert />;
  return <PaletteTool />;
}
function PaletteTool() {
  const { t } = useLocale();
  const [base, setBase] = useState('#245C49');
  const palette = generatePalette(base);
  return (
    <div>
      <PageHeader
        eyebrow={t('Design studio')}
        title={t('Color palette generator')}
        description={t('Create tonal palettes from a base color. Every swatch is generated locally and ready to copy.')}
      >
        <span className="source-badge">
          <Palette size={14} />
          {t('Local generator')}
        </span>
      </PageHeader>
      <div className="design-panel">
        <div className="color-input-row">
          <label>
            <span>{t('Base color')}</span>
            <div className="color-input">
              <input type="color" value={base} onChange={(event) => setBase(event.target.value)} />
              <input value={base} onChange={(event) => setBase(event.target.value)} />
            </div>
          </label>
          <div className="palette-preview" style={{ background: base }}>
            <span>{base.toUpperCase()}</span>
          </div>
        </div>
        <div className="swatches">
          {palette.map((color, index) => (
            <div className="swatch" key={color}>
              <div style={{ background: color }} />
              <span>{color.toUpperCase()}</span>
              <small>
                {t('Tone')} {index + 1}
              </small>
              <CopyButton value={color} label={t('Copy')} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function ContrastTool() {
  const { t } = useLocale();
  const [foreground, setForeground] = useState('#18251F');
  const [background, setBackground] = useState('#FFFFFF');
  const ratio = contrastRatio(foreground, background);
  const grade = wcagGrades(ratio);
  return (
    <div>
      <PageHeader
        eyebrow={t('Design studio')}
        title={t('WCAG contrast checker')}
        description={t('Calculate the contrast ratio between two colors and check WCAG 2.2 AA target thresholds.')}
      >
        <span className="source-badge">
          <Contrast size={14} />
          {t('Local calculation')}
        </span>
      </PageHeader>
      <div className="design-panel">
        <div className="contrast-inputs">
          <label>
            <span>{t('Foreground')}</span>
            <div className="color-input">
              <input type="color" value={foreground} onChange={(event) => setForeground(event.target.value)} />
              <input value={foreground} onChange={(event) => setForeground(event.target.value)} />
            </div>
          </label>
          <label>
            <span>{t('Background')}</span>
            <div className="color-input">
              <input type="color" value={background} onChange={(event) => setBackground(event.target.value)} />
              <input value={background} onChange={(event) => setBackground(event.target.value)} />
            </div>
          </label>
        </div>
        <div className="contrast-result" style={{ color: foreground, background }}>
          <strong>{ratio.toFixed(2)}:1</strong>
          <span>{t('Example text')}</span>
        </div>
        <div className="grade-grid">
          <div className={grade.aa ? 'pass' : 'fail'}>
            {grade.aa ? <Check size={16} /> : <span>×</span>}
            <strong>{t('AA normal text')}</strong>
            <small>4.5:1 required</small>
          </div>
          <div className={grade.large ? 'pass' : 'fail'}>
            {grade.large ? <Check size={16} /> : <span>×</span>}
            <strong>{t('AA large text')}</strong>
            <small>3:1 required</small>
          </div>
          <div className={grade.aaa ? 'pass' : 'fail'}>
            {grade.aaa ? <Check size={16} /> : <span>×</span>}
            <strong>{t('AAA normal text')}</strong>
            <small>7:1 required</small>
          </div>
        </div>
      </div>
    </div>
  );
}
function GradientTool() {
  const { t } = useLocale();
  const [from, setFrom] = useState('#245C49');
  const [to, setTo] = useState('#A5C9B4');
  const [angle, setAngle] = useState(135);
  const css = `linear-gradient(${angle}deg, ${from}, ${to})`;
  return (
    <div>
      <PageHeader
        eyebrow={t('Design studio')}
        title={t('CSS gradient builder')}
        description={t('Build a responsive CSS gradient with copyable output.')}
      >
        <span className="source-badge">
          <Sparkles size={14} />
          {t('Local generator')}
        </span>
      </PageHeader>
      <div className="design-panel">
        <div className="gradient-preview" style={{ background: css }} />
        <div className="gradient-controls">
          <label>
            <span>{t('From')}</span>
            <input type="color" value={from} onChange={(event) => setFrom(event.target.value)} />
          </label>
          <label>
            <span>{t('To')}</span>
            <input type="color" value={to} onChange={(event) => setTo(event.target.value)} />
          </label>
          <label>
            <span>{t('Angle')}</span>
            <input
              type="range"
              min="0"
              max="360"
              value={angle}
              onChange={(event) => setAngle(Number(event.target.value))}
            />
            <output>{angle}°</output>
          </label>
        </div>
        <Output value={`background: ${css};`} />
      </div>
    </div>
  );
}
function SvgTool({ convert }: { convert: boolean }) {
  const { t } = useLocale();
  const [svg, setSvg] = useState(
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16"/></svg>'
  );
  const output = convert ? svgToJsx(svg) : optimizeSvg(svg);
  return (
    <div>
      <PageHeader
        eyebrow={t('Design studio')}
        title={t(convert ? 'SVG to JSX converter' : 'SVG optimizer')}
        description={t(
          convert
            ? 'Convert SVG attributes to React-compatible JSX locally.'
            : 'Remove comments and safe formatting overhead from SVG markup.'
        )}
      >
        <span className="source-badge">
          <Copy size={14} />
          {t('Local conversion')}
        </span>
      </PageHeader>
      <div className="tool-workspace">
        <div className="editor-grid">
          <label className="editor-field">
            <span className="field-label">{t('SVG input')}</span>
            <textarea value={svg} onChange={(event) => setSvg(event.target.value)} rows={16} spellCheck={false} />
          </label>
          <Output value={output} label={t(convert ? 'JSX output' : 'Optimized SVG')} />
        </div>
      </div>
    </div>
  );
}
