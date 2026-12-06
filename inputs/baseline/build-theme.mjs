#!/usr/bin/env node
/**
 * build-theme.mjs
 *
 * Genera `theme.css` a partir del contrato YAML.
 *
 * Estrategia:
 *  1. Parsea el YAML.
 *  2. Expande recursivamente los {ref.path} en strings.
 *  3. Emite los grupos de tokens (colors, spacing_primitives, spacing,
 *     elevation, rounded, borders y typography) como CSS custom properties.
 *  4. Los grupos de reglas (do_not, validation, known_gaps, etc.) se omiten.
 *  5. Emite bloques literales (motion.reduced_motion_block,
 *     accessibility.focus_visible) tal cual.
 *
 * Uso:
 *   node build-theme.mjs
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CONTRACT_PATH = resolve(__dirname, 'bigso-corporate-design-system.contract.yaml');
const OUTPUT_PATH = resolve(__dirname, 'theme.css');

// --- Mini YAML parser --------------------------------------------------------
// Soporta: mappings, listas inline, strings, numbers, bools, multiline (|), comments.

function parseYAML(text) {
  const lines = text.split('\n');
  let i = 0;

  function isBlankOrComment(line) {
    const t = line.trim();
    return t === '' || t.startsWith('#');
  }

  function skipBlank() {
    while (i < lines.length && isBlankOrComment(lines[i])) i++;
  }

  function indentOf(line) {
    const m = line.match(/^(\s*)/);
    return m ? m[1].length : 0;
  }

  function parseBlock(minIndent) {
    const result = {};
    while (i < lines.length) {
      skipBlank();
      if (i >= lines.length) break;
      const line = lines[i];
      const ind = indentOf(line);
      if (ind < minIndent) break;
      const trimmed = line.trim();
      if (trimmed.startsWith('#')) { i++; continue; }
      const m = trimmed.match(/^([A-Za-z0-9_\-]+):\s*(.*)$/);
      if (!m) { i++; continue; }
      const key = m[1];
      const rest = m[2];
      i++;
      if (rest === '' || rest === undefined) {
        skipBlank();
        if (i < lines.length && indentOf(lines[i]) > ind) {
          result[key] = parseBlock(indentOf(lines[i]));
        } else {
          result[key] = null;
        }
      } else if (rest === '|') {
        const blockIndent = indentOf(lines[i]);
        const buf = [];
        while (i < lines.length) {
          if (lines[i].trim() === '') { buf.push(''); i++; continue; }
          if (indentOf(lines[i]) < blockIndent) break;
          buf.push(lines[i].slice(blockIndent));
          i++;
        }
        while (buf.length && buf[buf.length - 1] === '') buf.pop();
        result[key] = buf.join('\n');
      } else if (rest.startsWith('[') && rest.endsWith(']')) {
        const inner = rest.slice(1, -1).trim();
        result[key] = inner === '' ? [] : inner.split(',').map(s => {
          let v = s.trim();
          if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
            v = v.slice(1, -1);
          }
          return v;
        });
      } else if (rest === 'true') {
        result[key] = true;
      } else if (rest === 'false') {
        result[key] = false;
      } else if (rest === 'null' || rest === '~') {
        result[key] = null;
      } else if (/^-?\d+(\.\d+)?$/.test(rest)) {
        result[key] = Number(rest);
      } else {
        let v = rest;
        if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
          v = v.slice(1, -1);
        }
        result[key] = v;
      }
    }
    return result;
  }

  return parseBlock(0);
}

// --- Resolución de refs -------------------------------------------------------

function getByPath(obj, path) {
  const parts = path.split('.');
  let cur = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[p];
  }
  return cur;
}

function expandRefs(value, root, depth = 0) {
  if (depth > 10) return value;
  if (typeof value !== 'string') return value;
  return value.replace(/\{([a-zA-Z_][a-zA-Z0-9_.\-]*)\}/g, (_, path) => {
    const resolved = getByPath(root, path);
    if (resolved === undefined) {
      console.warn(`Ref no resuelto: {${path}}`);
      return `{${path}}`;
    }
    if (typeof resolved === 'string' || typeof resolved === 'number') {
      if (typeof resolved === 'string' && resolved.includes('{')) {
        return expandRefs(resolved, root, depth + 1);
      }
      return String(resolved);
    }
    // Si es un dict (e.g. typography.button), emitir como JSON
    if (typeof resolved === 'object' && resolved !== null) {
      return JSON.stringify(resolved);
    }
    return String(resolved);
  });
}

function expandDeep(obj, root) {
  if (obj == null) return obj;
  if (typeof obj === 'string') return expandRefs(obj, root);
  if (typeof obj === 'number' || typeof obj === 'boolean') return obj;
  if (Array.isArray(obj)) return obj.map(v => expandDeep(v, root));
  if (typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      out[k] = expandDeep(v, root);
    }
    return out;
  }
  return obj;
}

// --- Helpers de naming --------------------------------------------------------

function kebab(s) {
  return s.replace(/[_\.]/g, '-').replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');
}

function emitSimple(obj, prefix, lines) {
  for (const [k, v] of Object.entries(obj)) {
    const key = `--${prefix}-${kebab(k)}`;
    if (v == null) continue;
    if (typeof v === 'string') {
      lines.push(`  ${key}: ${v};`);
    } else if (typeof v === 'number' || typeof v === 'boolean') {
      lines.push(`  ${key}: ${v};`);
    } else if (Array.isArray(v)) {
      lines.push(`  /* ${key}: array, no emitido */`);
    } else if (typeof v === 'object') {
      lines.push(`  /* ${key}: sub-dict omitido */`);
    }
  }
}

// --- Main ---------------------------------------------------------------------

const raw = readFileSync(CONTRACT_PATH, 'utf8');
const data = parseYAML(raw);
const expanded = expandDeep(data, data);

const out = [];
out.push('/* ==========================================================================');
out.push(' * theme.css');
out.push(' * Generado automáticamente desde bigso-corporate-design-system.contract.yaml');
out.push(' * NO EDITAR A MANO — modificar el contrato y regenerar con build-theme.mjs');
out.push(' * ========================================================================== */');
out.push('');

out.push(':root {');
out.push('  color-scheme: light;');
out.push('');

if (expanded.colors) {
  out.push('  /* Colors */');
  emitSimple(expanded.colors, 'color', out);
  out.push('');
}

if (expanded.spacing_primitives) {
  out.push('  /* Numeric spacing primitives */');
  emitSimple(expanded.spacing_primitives, 'space', out);
  out.push('');
}

if (expanded.spacing) {
  out.push('  /* Spacing */');
  emitSimple(expanded.spacing, 'space', out);
  out.push('');
}

if (expanded.typography) {
  out.push('  /* Typography */');
  for (const [k, v] of Object.entries(expanded.typography)) {
    if (v == null || typeof v !== 'object') continue;
    for (const [prop, val] of Object.entries(v)) {
      if (val == null) continue;
      if (typeof val === 'string' || typeof val === 'number') {
        out.push(`  --text-${kebab(k)}-${kebab(prop)}: ${val};`);
      }
    }
  }
  out.push('');
}

if (expanded.elevation) {
  out.push('  /* Elevation */');
  for (const [k, v] of Object.entries(expanded.elevation)) {
    if (v == null || typeof v !== 'string') continue;
    if (v === 'none' || v.includes('rgb') || v.includes('px')) {
      out.push(`  --shadow-${kebab(k)}: ${v};`);
    }
  }
  out.push('');
}

if (expanded.motion?.durations) {
  out.push('  /* Motion durations */');
  emitSimple(expanded.motion.durations, 'duration', out);
  out.push('');
}

if (expanded.motion?.easing) {
  out.push('  /* Motion easing */');
  emitSimple(expanded.motion.easing, 'ease', out);
  out.push('');
}

if (expanded.rounded) {
  out.push('  /* Rounded */');
  emitSimple(expanded.rounded, 'radius', out);
  out.push('');
}

if (expanded.borders) {
  out.push('  /* Borders (shorthands) */');
  for (const [k, v] of Object.entries(expanded.borders)) {
    if (v == null) continue;
    if (typeof v === 'string') {
      out.push(`  --border-${kebab(k)}: ${v};`);
    }
  }
  out.push('');
}

if (expanded.font_family) {
  out.push('  /* Font family */');
  if (expanded.font_family.sans) out.push(`  --font-sans: ${expanded.font_family.sans};`);
  if (expanded.font_family.mono) out.push(`  --font-mono: ${expanded.font_family.mono};`);
  out.push('');
}

if (expanded.containers) {
  out.push('  /* Containers */');
  for (const [k, v] of Object.entries(expanded.containers)) {
    if (v == null || typeof v !== 'object') continue;
    for (const [k2, v2] of Object.entries(v)) {
      if (v2 == null) continue;
      out.push(`  --container-${kebab(k)}-${kebab(k2)}: ${v2};`);
    }
  }
  out.push('');
}

out.push('}');
out.push('');

if (expanded.colors_dark) {
  const emitDarkTokens = (indent) => {
    for (const [k, v] of Object.entries(expanded.colors_dark)) {
      if (v == null || typeof v !== 'string') continue;
      out.push(`${indent}--color-${kebab(k)}: ${v};`);
    }
  };
  out.push('/* Explicit and system dark themes */');
  out.push(':root.light { color-scheme: light; }');
  out.push(':root.dark {');
  out.push('  color-scheme: dark;');
  emitDarkTokens('  ');
  out.push('}');
  out.push('@media (prefers-color-scheme: dark) {');
  out.push('  :root:not(.light):not(.dark) {');
  out.push('    color-scheme: dark;');
  emitDarkTokens('    ');
  out.push('  }');
  out.push('}');
  out.push('');
}

if (expanded.motion && expanded.motion.reduced_motion_block) {
  out.push('/* Reduced motion */');
  out.push(expanded.motion.reduced_motion_block);
  out.push('');
}

if (expanded.accessibility && expanded.accessibility.focus_visible) {
  out.push('/* Focus visible */');
  out.push(expanded.accessibility.focus_visible);
  out.push('');
}

if (expanded.components) {
  out.push('/* ==========================================================================');
  out.push(' * Component tokens');
  out.push(' * Cada componente define sus tokens como --component-<name>-<prop>.');
  out.push(' * Usar: box-shadow: var(--component-card-default-shadow);');
  out.push(' * ========================================================================== */');
  out.push('');
  const componentVars = [];
  const componentGroups = new Map();
  for (const [name, def] of Object.entries(expanded.components)) {
    if (def == null || typeof def !== 'object') continue;
    const vars = [];
    for (const [prop, val] of Object.entries(def)) {
      const k = `--component-${kebab(name)}-${kebab(prop)}`;
      if (val == null) continue;
      if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') {
        vars.push(`  ${k}: ${val};`);
      } else if (Array.isArray(val)) {
        // skip
      } else if (typeof val === 'object') {
        for (const [sub, subVal] of Object.entries(val)) {
          const k2 = `${k}-${kebab(sub)}`;
          if (subVal == null) continue;
          if (typeof subVal === 'string' || typeof subVal === 'number' || typeof subVal === 'boolean') {
            vars.push(`  ${k2}: ${subVal};`);
          }
        }
      }
    }
    if (vars.length) {
      componentGroups.set(name, vars);
    }
  }
  out.push(':root {');
  for (const [name, vars] of componentGroups) {
    out.push(`  /* ${name} */`);
    vars.forEach(v => out.push(v));
  }
  out.push(`}`);
  out.push(`/* Total componentes emitidos: ${componentGroups.size} */`);
  out.push('');
}

out.push('/* ==========================================================================');
out.push(' * End of generated theme');
out.push(' * Source: bigso-corporate-design-system.contract.yaml');
out.push(' * Regenerate: node build-theme.mjs');
out.push(' * ========================================================================== */');

writeFileSync(OUTPUT_PATH, out.join('\n'), 'utf8');

const totalLines = out.length;
const totalVars = (out.join('\n').match(/--[a-z][a-z0-9-]+:/g) || []).length;
console.log(`OK theme.css generado: ${OUTPUT_PATH}`);
console.log(`  Lineas: ${totalLines}`);
console.log(`  CSS custom properties: ${totalVars}`);
