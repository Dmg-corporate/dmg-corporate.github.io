// Fabrique le favicon et les icônes à partir du losange DMG Corporate. Usage : node scripts/make-icons.mjs
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const BRAND = 'src/assets/brand';
const BACKGROUND = '#070b14';
const symbol = readFileSync(`${BRAND}/corporate-sombre.svg`);

mkdirSync('public/icons', { recursive: true });
// Version simplifiée aux traits épais : lisible à 16 et 32 px.
copyFileSync(`${BRAND}/corporate-simplifie-sombre.svg`, 'public/favicon.svg');

/** Losange centré sur fond bleu nuit ; `scale` = part du carré occupée (zone sûre des icônes « maskable »). */
async function icon(size, scale, file) {
  const inner = Math.round(size * scale);
  const mark = await sharp(symbol, { density: 400 }).resize(inner, inner).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: BACKGROUND } })
    .composite([{ input: mark, gravity: 'centre' }])
    .png({ compressionLevel: 9 })
    .toFile(`public/icons/${file}`);
}

await Promise.all([
  icon(192, 0.86, 'icon-192.png'),
  icon(512, 0.86, 'icon-512.png'),
  icon(512, 0.62, 'maskable-512.png'),
  icon(180, 0.78, 'apple-touch-icon.png'),
]);
