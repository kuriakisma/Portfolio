import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { stdin as input, stdout as output } from 'node:process';
import { createInterface } from 'node:readline/promises';

const TARGET_NAME = 'portfolio.private.json';
const SKELETON_PATH = resolve(process.cwd(), 'src/data/portfolio.json');
const BUILD_SCRIPT = resolve(process.cwd(), 'scripts/build-private.mjs');

function normalizeTargetPath(rawInput) {
  const cleaned = rawInput.trim().replace(/^["']|["']$/g, '');
  if (!cleaned) return null;

  const resolved = resolve(cleaned);
  if (basename(resolved).toLowerCase() === TARGET_NAME) {
    return resolved;
  }

  if (existsSync(resolved) && statSync(resolved).isFile()) {
    return join(dirname(resolved), TARGET_NAME);
  }

  if (resolved.toLowerCase().endsWith('.json')) {
    return join(dirname(resolved), TARGET_NAME);
  }

  return join(resolved, TARGET_NAME);
}

const rl = createInterface({ input, output });
let rawPath = '';
try {
  rawPath = await rl.question(`Ruta de la carpeta (o archivo ${TARGET_NAME}): `);
} finally {
  rl.close();
}

const targetPath = normalizeTargetPath(rawPath);
if (!targetPath) {
  console.error('No se introdujo ninguna ruta.');
  process.exit(1);
}

if (!existsSync(targetPath)) {
  if (!existsSync(SKELETON_PATH)) {
    console.error(`No se encontró el archivo de ejemplo: ${SKELETON_PATH}`);
    process.exit(1);
  }
  mkdirSync(dirname(targetPath), { recursive: true });
  copyFileSync(SKELETON_PATH, targetPath);
  console.log(`Creado esqueleto en: ${targetPath}`);
  console.log('Edítalo (por ejemplo con tools/editor.html) y vuelve a ejecutar este script para compilar.');
  process.exit(0);
}

console.log(`Encontrado ${targetPath}. Compilando...`);
execFileSync(process.execPath, [BUILD_SCRIPT, targetPath], { stdio: 'inherit' });
