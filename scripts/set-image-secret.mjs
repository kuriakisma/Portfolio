import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { basename, extname, resolve } from 'node:path';

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif', '.avif']);
const MAX_SECRET_BYTES = 48 * 1024;

const inputPath = process.argv[2];
const printOnly = process.argv.includes('--print');

if (!inputPath) {
  console.error('Uso: node scripts/set-image-secret.mjs <ruta-imagen> [--print]');
  process.exit(1);
}

const filePath = resolve(process.cwd(), inputPath);
if (!existsSync(filePath) || !statSync(filePath).isFile()) {
  console.error(`No existe el archivo: ${filePath}`);
  process.exit(1);
}

const ext = extname(filePath).toLowerCase();
if (!IMAGE_EXTS.has(ext)) {
  console.error(`Formato no soportado: ${ext}. Usa JPG, PNG, WebP, SVG, GIF o AVIF.`);
  process.exit(1);
}

const fileName = basename(filePath).toLowerCase().replace(/[^a-z0-9.]+/g, '-');
const stem = fileName.slice(0, -ext.length);
const secretName =
  'IMAGE_' +
  `${stem}_${ext.slice(1)}`
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toUpperCase();

const bytes = readFileSync(filePath);
const base64 = bytes.toString('base64');
if (base64.length > MAX_SECRET_BYTES) {
  console.error(
    `La imagen pesa ${bytes.length} bytes y su base64 ocupa ${base64.length} bytes (máximo ${MAX_SECRET_BYTES}).\n` +
      'Optimízala primero (por ejemplo a WebP de 640px de ancho y calidad 70).',
  );
  process.exit(1);
}

console.log(`Archivo: ${fileName}`);
console.log(`Secret:  ${secretName}`);
console.log(`Tamaño:  ${bytes.length} bytes (base64: ${base64.length} bytes)`);

if (printOnly) {
  process.stdout.write(base64 + '\n');
  process.exit(0);
}

const result = spawnSync(
  process.platform === 'win32' ? 'gh.cmd' : 'gh',
  ['secret', 'set', secretName],
  {
    input: base64,
    stdio: ['pipe', 'inherit', 'inherit'],
    shell: process.platform === 'win32',
  },
);

if (result.status !== 0) {
  console.error('No se pudo configurar el secret con gh. ¿Has ejecutado "gh auth login"?');
  process.exit(result.status || 1);
}

console.log(`Secret ${secretName} configurado en GitHub.`);
