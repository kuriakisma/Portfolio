import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const IMAGE_EXTS = new Set(['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif', 'avif']);
const SECRET_NAME_RE = /^IMAGE_([A-Z0-9_]+)_([A-Z0-9]+)$/;

function secretNameForFile(fileName) {
  const normalized = fileName.toLowerCase();
  const safeName = normalized.replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').toUpperCase();
  return `IMAGE_${safeName}`;
}

function parseSecrets(raw) {
  if (!raw || !raw.trim()) return {};
  try {
    return JSON.parse(raw);
  } catch (error) {
    throw new Error(`No se pudo leer SECRETS_JSON: ${error.message}`);
  }
}

function injectImages(secrets) {
  const imagesDir = resolve(process.cwd(), 'public/images');
  mkdirSync(imagesDir, { recursive: true });

  const injected = [];
  for (const [name, value] of Object.entries(secrets)) {
    const match = SECRET_NAME_RE.exec(name);
    if (!match || typeof value !== 'string' || !value.trim()) continue;

    const stem = match[1].toLowerCase().replace(/_/g, '-');
    const ext = match[2].toLowerCase();
    if (!IMAGE_EXTS.has(ext)) {
      throw new Error(`Extensión no soportada en el secret ${name}: .${ext}`);
    }

    const cleaned = value.replace(/\s+/g, '');
    const bytes = Buffer.from(cleaned, 'base64');
    if (bytes.length === 0) {
      throw new Error(`El secret ${name} está vacío o no es base64 válido.`);
    }

    const fileName = `${stem}.${ext}`;
    const targetPath = join(imagesDir, fileName);
    mkdirSync(dirname(targetPath), { recursive: true });
    writeFileSync(targetPath, bytes);
    injected.push(fileName);
    console.log(`Imagen inyectada desde secret ${name}: public/images/${fileName} (${bytes.length} bytes)`);
  }

  return injected;
}

function assertReferencedImagesExist() {
  const dataPath = resolve(process.cwd(), 'src/data/portfolio.json');
  const data = JSON.parse(readFileSync(dataPath, 'utf8').replace(/^\uFEFF/, ''));
  const references = [
    data.portraitImage,
    ...(data.projects || []).map((project) => project.image),
  ].filter((value) => typeof value === 'string' && value.startsWith('/images/'));

  const missing = [];
  for (const ref of references) {
    const fileName = ref.slice('/images/'.length);
    const targetPath = resolve(process.cwd(), 'public', ref.replace(/^\//, ''));
    if (!existsSync(targetPath)) {
      missing.push(`${ref} (secret ${secretNameForFile(fileName)})`);
    }
  }

  if (missing.length > 0) {
    throw new Error(
      'Faltan imágenes referenciadas en src/data/portfolio.json:\n  ' +
        missing.join('\n  ') +
        '\nConfigura esos secrets en GitHub o copia los archivos en public/images antes de compilar.',
    );
  }
}

const secrets = parseSecrets(process.env.SECRETS_JSON);
injectImages(secrets);
assertReferencedImagesExist();
