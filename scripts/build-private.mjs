import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const targetPath = resolve(process.cwd(), 'src/data/portfolio.json');
const cliPath = process.argv[2];
const envFile = process.env.PORTFOLIO_DATA_FILE;
const envJson = process.env.PORTFOLIO_JSON;

let rawPrivate;
if (envJson && envJson.trim().length > 0) {
  rawPrivate = envJson;
} else if (cliPath || envFile) {
  const sourcePath = resolve(process.cwd(), cliPath || envFile);
  rawPrivate = readFileSync(sourcePath, 'utf8');
} else {
  console.error(
    'Indica tu JSON privado mediante:\n' +
      '  npm run build:private -- "C:\\ruta\\a\\portfolio.private.json"\n' +
      'o las variables PORTFOLIO_DATA_FILE / PORTFOLIO_JSON.',
  );
  process.exit(1);
}

let parsed;
try {
  parsed = JSON.parse(rawPrivate);
} catch (err) {
  console.error('El archivo JSON privado no es válido:', err.message);
  process.exit(1);
}

if (!parsed || typeof parsed !== 'object' || !parsed.name || !Array.isArray(parsed.projects)) {
  console.error('El JSON privado no tiene la estructura esperada (faltan "name" o "projects").');
  process.exit(1);
}

const originalContent = readFileSync(targetPath, 'utf8');
const astroBin = resolve(process.cwd(), 'node_modules/astro/astro.js');

try {
  writeFileSync(targetPath, JSON.stringify(parsed, null, 2) + '\n', 'utf8');
  execFileSync(process.execPath, [astroBin, 'build'], {
    stdio: 'inherit',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
} finally {
  writeFileSync(targetPath, originalContent, 'utf8');
}
