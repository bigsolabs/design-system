#!/usr/bin/env node

import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const options = new Map();
for (let index = 2; index < process.argv.length; index += 1) {
  const arg = process.argv[index];
  if (arg === '--check') options.set('check', true);
  else if (arg.startsWith('--')) options.set(arg.slice(2), process.argv[++index]);
  else throw new Error(`Argumento desconocido: ${arg}`);
}

const contractPath = resolve(options.get('contract') ?? `${root}/inputs/baseline/bigso-corporate-design-system.contract.yaml`);
const outputPath = resolve(options.get('output') ?? `${root}/dist/tokens.css`);
const contract = yaml.load(readFileSync(contractPath, 'utf8'), { schema: yaml.DEFAULT_SCHEMA });

function kebab(value) {
  return String(value).replace(/([a-z0-9])([A-Z])/g, '$1-$2').replaceAll('_', '-').toLowerCase();
}

function atPath(object, path) {
  return path.split('.').reduce((value, key) => value?.[key], object);
}

function expand(value, depth = 0) {
  if (depth > 20) throw new Error('Se excedió la profundidad al resolver referencias del contrato.');
  if (Array.isArray(value)) return value.map((item) => expand(item, depth + 1));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, expand(item, depth + 1)]));
  }
  if (typeof value !== 'string') return value;
  const exactRef = value.match(/^\{([A-Za-z0-9_.-]+)\}$/);
  if (exactRef) {
    const resolved = atPath(contract, exactRef[1]);
    if (resolved === undefined) throw new Error(`Referencia no resuelta: ${value}`);
    return expand(resolved, depth + 1);
  }
  return value.replace(/\{([A-Za-z0-9_.-]+)\}/g, (_match, path) => {
    const resolved = atPath(contract, path);
    if (resolved === undefined || (resolved && typeof resolved === 'object')) {
      throw new Error(`Referencia escalar no resuelta o no escalar: {${path}}`);
    }
    return String(resolved);
  });
}

function cssValue(value, tokenName) {
  if (typeof value !== 'string' && typeof value !== 'number' && typeof value !== 'boolean') {
    throw new Error(`Valor no escalar para ${tokenName}`);
  }
  const text = String(value).trim();
  if (!text || /[;{}<>\n\r]/.test(text)) throw new Error(`Valor CSS inseguro para ${tokenName}: ${text}`);
  return text;
}

function add(map, name, value, source) {
  const resolved = cssValue(expand(value), name);
  if (map.has(name) && map.get(name).value !== resolved) {
    throw new Error(`Definiciones contradictorias de ${name}: ${map.get(name).source}=${map.get(name).value}; ${source}=${resolved}`);
  }
  map.set(name, { value: resolved, source });
}

function addFlat(map, object, prefix, source) {
  if (!object || typeof object !== 'object' || Array.isArray(object)) return;
  for (const [key, value] of Object.entries(object)) {
    if (value === null || value === undefined || typeof value === 'object') continue;
    add(map, `--${prefix}${kebab(key)}`, value, `${source}.${key}`);
  }
}

function customProperties(block, map, source) {
  if (typeof block !== 'string') return;
  let mode = null;
  for (const line of block.split('\n')) {
    const trimmed = line.trim();
    if (trimmed === ':root {') { mode = 'base'; continue; }
    if (trimmed === ':root.dark {' || trimmed === ':root:not(.light):not(.dark) {') { mode = 'dark'; continue; }
    if (trimmed === '}') { mode = null; continue; }
    if (!mode) continue;
    for (const match of line.matchAll(/(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);/g)) {
      add(map[mode], match[1], match[2], `${source}.${mode}`);
    }
  }
}

const base = new Map();
const dark = new Map();
const spartanBase = new Map();
const spartanDark = new Map();
addFlat(base, contract.colors, 'color-', 'colors');
addFlat(dark, contract.colors_dark, 'color-', 'colors_dark');
addFlat(base, contract.spacing_primitives, 'space-', 'spacing_primitives');
addFlat(base, contract.spacing, 'space-', 'spacing');
addFlat(base, contract.rounded, 'radius-', 'rounded');
addFlat(base, contract.motion?.durations, 'duration-', 'motion.durations');
addFlat(base, contract.motion?.easing, 'ease-', 'motion.easing');
addFlat(base, contract.elevation, 'shadow-', 'elevation');

for (const [name, values] of Object.entries(contract.typography ?? {})) {
  if (!values || typeof values !== 'object' || Array.isArray(values)) continue;
  for (const [property, value] of Object.entries(values)) {
    add(base, `--text-${kebab(name)}-${kebab(property)}`, value, `typography.${name}.${property}`);
  }
}

for (const [name, value] of Object.entries(contract.glass?.surface ?? {})) {
  add(base, `--glass-surface-${kebab(name)}`, value, `glass.surface.${name}`);
}
for (const key of ['border', 'highlight', 'shadow', 'blur', 'blur_nav']) {
  if (contract.glass?.[key] !== undefined) add(base, `--glass-${kebab(key)}`, contract.glass[key], `glass.${key}`);
}
for (const [name, value] of Object.entries(contract.glass?.radius ?? {})) {
  add(base, `--glass-radius-${kebab(name)}`, value, `glass.radius.${name}`);
}
for (const [name, value] of Object.entries(contract.glass?.dark?.surface ?? {})) {
  add(dark, `--glass-surface-${kebab(name)}`, value, `glass.dark.surface.${name}`);
}
for (const key of ['border', 'highlight', 'shadow']) {
  if (contract.glass?.dark?.[key] !== undefined) add(dark, `--glass-${kebab(key)}`, contract.glass.dark[key], `glass.dark.${key}`);
}

for (const [name, value] of Object.entries(contract.borders ?? {})) {
  add(base, `--border-${kebab(name)}`, value, `borders.${name}`);
}
for (const key of ['sans', 'mono']) {
  if (contract.font_family?.[key] !== undefined) add(base, `--font-${key}`, contract.font_family[key], `font_family.${key}`);
}
for (const [name, entry] of Object.entries(contract.containers ?? {})) {
  if (entry?.maxWidth !== undefined) add(base, `--container-${kebab(name)}-max-width`, entry.maxWidth, `containers.${name}.maxWidth`);
}

for (const [component, definition] of Object.entries(contract.components ?? {})) {
  const typography = definition?.typography;
  if (typography === undefined) continue;
  const resolved = expand(typography);
  if (!resolved || typeof resolved !== 'object' || Array.isArray(resolved)) continue;
  for (const [property, value] of Object.entries(resolved)) {
    add(base, `--component-${kebab(component)}-typography-${kebab(property)}`, value, `components.${component}.typography.${property}`);
  }
}

customProperties(contract.css_custom_properties, { base, dark }, 'css_custom_properties');
dark.set('color-scheme', { value: 'dark', source: 'dark_mode.precedence' });

for (const [mode, source] of [['base', base], ['dark', dark]]) {
  const target = mode === 'base' ? spartanBase : spartanDark;
  for (const entry of source) target.set(...entry);
}

const spartanAliases = [
  ['--background', 'surface-canvas', 'surface-canvas'],
  ['--foreground', 'ink', 'ink'],
  ['--card', 'surface', 'surface'],
  ['--card-foreground', 'ink', 'ink'],
  ['--popover', 'surface', 'surface'],
  ['--popover-foreground', 'ink', 'ink'],
  ['--primary', 'brand', 'brand'],
  ['--primary-foreground', 'brand-action-foreground', 'brand-action-foreground'],
  ['--secondary', 'badge-default-surface', 'badge-default-surface'],
  ['--secondary-foreground', 'badge-default-text', 'badge-default-text'],
  ['--muted', 'badge-default-surface', 'badge-default-surface'],
  ['--muted-foreground', 'body-muted', 'body-muted'],
  ['--accent', 'brand-surface', 'brand-surface'],
  ['--accent-foreground', 'brand', 'brand'],
  ['--destructive', 'feedback-error', 'feedback-error'],
  ['--destructive-foreground', 'ink', 'ink'],
  ['--border', 'border', 'border'],
  ['--input', 'badge-default-surface', 'badge-default-surface'],
  ['--ring', 'brand-ring', 'brand'],
  ['--chart-1', 'brand', 'brand'],
  ['--chart-2', 'feedback-success', 'feedback-success'],
  ['--chart-3', 'feedback-warning', 'feedback-warning'],
  ['--chart-4', 'feedback-error', 'feedback-error'],
  ['--chart-5', 'body-muted', 'body-muted'],
  ['--sidebar', 'sidebar-surface', 'sidebar-surface'],
  ['--sidebar-foreground', 'sidebar-foreground', 'sidebar-foreground'],
  ['--sidebar-muted', 'sidebar-muted', 'sidebar-muted'],
  ['--sidebar-primary', 'brand', 'brand'],
  ['--sidebar-primary-foreground', 'brand-action-foreground', 'brand-action-foreground'],
  ['--sidebar-accent', 'sidebar-active-surface', 'sidebar-active-surface'],
  ['--sidebar-accent-foreground', 'sidebar-foreground', 'sidebar-foreground'],
  ['--sidebar-border', 'sidebar-separator', 'sidebar-separator'],
  ['--sidebar-ring', 'sidebar-focus', 'sidebar-focus'],
];

for (const [alias, lightToken, darkToken] of spartanAliases) {
  add(spartanBase, alias, `{colors.${lightToken}}`, `spartan.colors.${lightToken}`);
  const darkValue = contract.colors_dark?.[darkToken] !== undefined
    ? `{colors_dark.${darkToken}}`
    : `{colors.${darkToken}}`;
  add(spartanDark, alias, darkValue, `spartan.colors_dark.${darkToken}`);
}
// El preset oficial de Spartan usa esta base para derivar la escala de radios de Luma.
add(spartanBase, '--radius', '0.625rem', 'spartan.luma.radius');

function declarationBlock(selector, tokens, prefix = '  ') {
  const lines = [`${selector} {`];
  for (const [name, { value }] of tokens) lines.push(`${prefix}${name}: ${value};`);
  lines.push('}');
  return lines.join('\n');
}

const darkBlock = declarationBlock(':root.dark', dark);
const systemDarkBlock = declarationBlock(':root:not(.light):not(.dark)', dark, '    ');
if (!darkBlock.includes('color-scheme: dark;') || !systemDarkBlock.includes('color-scheme: dark;')) {
  throw new Error('Los temas oscuros deben declarar color-scheme: dark para los controles nativos.');
}
const output = [
  `/* BIGSO corporate design system v${contract.version}; generated from YAML. Do not edit. */`,
  declarationBlock(':root', new Map([['color-scheme', { value: 'light', source: 'generator' }], ...base])),
  ':root.light { color-scheme: light; }',
  darkBlock,
  '@media (prefers-color-scheme: dark) {',
  `  ${systemDarkBlock.replaceAll('\n', '\n  ')}`,
  '}',
];
if (contract.motion?.reduced_motion_block) output.push(expand(contract.motion.reduced_motion_block));
if (contract.accessibility?.focus_visible) output.push(expand(contract.accessibility.focus_visible));
const css = `${output.join('\n\n')}\n`;

const spartanTheme = [
  `/* Tema Spartan Bigso v${contract.version}; generado desde YAML. No editar. */`,
  declarationBlock(':root', new Map([['color-scheme', { value: 'light', source: 'generator' }], ...spartanBase])),
  ':root.light { color-scheme: light; }',
  declarationBlock(':root.dark', spartanDark),
  '@media (prefers-color-scheme: dark) {',
  `  ${declarationBlock(':root:not(.light):not(.dark)', spartanDark, '    ').replaceAll('\n', '\n  ')}`,
  '}',
];
if (contract.motion?.reduced_motion_block) spartanTheme.push(expand(contract.motion.reduced_motion_block));
if (contract.accessibility?.focus_visible) spartanTheme.push(expand(contract.accessibility.focus_visible));
spartanTheme.push(`@theme inline {
  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-muted: var(--sidebar-muted);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}`);
const spartanCss = `${spartanTheme.join('\n\n')}\n`;
const spartanOutputPath = resolve(options.get('spartan-output') ?? `${root}/packages/tokens/dist/spartan-bigso.css`);

if (options.get('check')) {
  const current = readFileSync(outputPath, 'utf8');
  if (current !== css) throw new Error(`La salida está desactualizada: ${outputPath}`);
  const currentSpartan = readFileSync(spartanOutputPath, 'utf8');
  if (currentSpartan !== spartanCss) throw new Error(`La salida está desactualizada: ${spartanOutputPath}`);
  console.log(`OK ${outputPath}`);
  console.log(`OK ${spartanOutputPath}`);
} else {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, css);
  console.log(`Generados ${base.size + dark.size} tokens desde ${contractPath} en ${outputPath}`);
  mkdirSync(dirname(spartanOutputPath), { recursive: true });
  writeFileSync(spartanOutputPath, spartanCss);
  console.log(`Generado tema Spartan Bigso desde ${contractPath} en ${spartanOutputPath}`);
}
