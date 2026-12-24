// Fabrique public/og/default.png (1200 x 630) : logo horizontal DMG Corporate sur fond bleu nuit.
// Aperçu PROVISOIRE des partages, à valider. Usage : node scripts/make-og-default.mjs
import sharp from 'sharp';

const logo = await sharp('src/assets/brand/corporate-horizontal-sombre.png').resize({ width: 900 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#070b14' } })
  .composite([{ input: logo, gravity: 'centre' }])
  .png({ compressionLevel: 9 })
  .toFile('public/og/default.png');
