#!/usr/bin/env node

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const sourceArgumentIndex = args.indexOf('--source');
const sourceRoot = resolve(sourceArgumentIndex >= 0 ? args[sourceArgumentIndex + 1] : resolve(root, 'brand'));
if (sourceArgumentIndex >= 0 && !args[sourceArgumentIndex + 1]) {
  throw new Error('Uso: node tools/sync-baseline.mjs [--check] [--source <directorio-brand>]');
}
for (const arg of args) {
  if (arg !== '--check' && arg !== '--source' && !(sourceArgumentIndex >= 0 && args[sourceArgumentIndex + 1] === arg)) {
    throw new Error(`Argumento desconocido: ${arg}`);
  }
}

const files = [
  'bigso-corporate-design-system.contract.yaml',
  'bigso-corporate-design-system.md',
  'design-system-changelog.md',
  'build-theme.mjs',
  'bigso-agent-system-prompt.md',
  'bigso-design-skill.md',
  'logos/bigs-labs-version2.svg',
  'logos/bigso-so.svg',
  'logos/bigso-wordmark-compact.svg',
  'logos/bigso-wordmark-full.svg',
];

const missing = files.filter((file) => !existsSync(resolve(sourceRoot, file)));
if (missing.length) {
  throw new Error(`No se encontraron todas las fuentes en ${sourceRoot}:\n${missing.map((file) => `- ${file}`).join('\n')}`);
}

const drift = files.filter((file) => {
  const source = readFileSync(resolve(sourceRoot, file));
  const targetPath = resolve(root, 'inputs/baseline', file);
  return !existsSync(targetPath) || !readFileSync(targetPath).equals(source);
});

if (checkOnly) {
  if (drift.length) {
    throw new Error(`Las copias derivadas no coinciden con ${sourceRoot}:\n${drift.map((file) => `- ${file}`).join('\n')}`);
  }
  console.log(`OK: ${files.length} archivos derivados coinciden con ${sourceRoot}`);
} else {
  for (const file of drift) {
    const targetPath = resolve(root, 'inputs/baseline', file);
    mkdirSync(dirname(targetPath), { recursive: true });
    copyFileSync(resolve(sourceRoot, file), targetPath);
    console.log(`Sincronizado ${relative(root, targetPath)}`);
  }
  console.log(drift.length ? `Sincronización completada: ${drift.length} archivo(s).` : 'Las copias derivadas ya estaban actualizadas.');
}
