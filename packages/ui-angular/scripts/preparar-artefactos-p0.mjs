import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = resolve(process.env.BIGSO_DESIGN_SYSTEM_DIR ?? resolve(root, '../..'));
const artifacts = resolve(root, 'artifacts');
const temporary = mkdtempSync(resolve(tmpdir(), 'bigso-p0-'));
mkdirSync(artifacts, { recursive: true });
try {
  if (process.argv[2] === 'tokens') {
    execFileSync('npm', ['pack', './packages/tokens', '--pack-destination', temporary], { cwd: tokens, stdio: 'inherit' });
    for (const name of ['bigso-tokens-local.tgz', 'bigso-tokens-p0.tgz']) copyFileSync(resolve(temporary, 'bigso-tokens-0.0.0-local.tgz'), resolve(artifacts, name));
  } else if (process.argv[2] === 'ui') {
    execFileSync('npm', ['pack', '--ignore-scripts', '--pack-destination', temporary], { cwd: root, stdio: 'inherit' });
    for (const name of ['bigso-ui-0.0.0-local.tgz', 'bigso-ui-p0-luma-accesible.tgz']) copyFileSync(resolve(temporary, 'bigso-ui-0.0.0-local.tgz'), resolve(artifacts, name));
  } else {
    throw new Error('Usa: node scripts/preparar-artefactos-p0.mjs tokens|ui');
  }
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
