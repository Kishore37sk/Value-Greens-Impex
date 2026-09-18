/**
 * Generates web-optimised variants of the master Value Greens Impex logo.
 * Master file: src/assets/logo/value-greens-impex-logo.png (1254 x 1254)
 * The aspect ratio is always preserved - variants only change pixel density.
 *
 * Run: npm run optimize:logo
 */
import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const master = resolve(root, 'src/assets/logo/value-greens-impex-logo.png');
const outDir = resolve(root, 'public/brand');

const variants = [
  { size: 1200, name: 'logo-1200' },
  { size: 512, name: 'logo-512' },
  { size: 256, name: 'logo-256' },
  { size: 128, name: 'logo-128' },
];

await mkdir(outDir, { recursive: true });

for (const { size, name } of variants) {
  const base = sharp(master).resize(size, size, { fit: 'inside', withoutEnlargement: true });
  await base.clone().webp({ quality: 88, effort: 6 }).toFile(resolve(outDir, `${name}.webp`));
  await base.clone().png({ quality: 90, compressionLevel: 9 }).toFile(resolve(outDir, `${name}.png`));
  console.log(`  generated ${name}.webp + ${name}.png (${size}px)`);
}

// Favicon + Apple touch icon
await sharp(master).resize(180, 180).png({ compressionLevel: 9 }).toFile(resolve(outDir, 'apple-touch-icon.png'));
await sharp(master).resize(32, 32).png({ compressionLevel: 9 }).toFile(resolve(root, 'public/favicon.png'));
await sharp(master).resize(192, 192).png({ compressionLevel: 9 }).toFile(resolve(outDir, 'icon-192.png'));
await sharp(master).resize(512, 512).png({ compressionLevel: 9 }).toFile(resolve(outDir, 'icon-512.png'));

// Open Graph card: logo centred on the brand canvas colour, 1200x630.
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: '#F7F4EC' },
})
  .composite([
    {
      input: await sharp(master).resize(560, 560, { fit: 'inside' }).toBuffer(),
      gravity: 'centre',
    },
  ])
  .jpeg({ quality: 88 })
  .toFile(resolve(outDir, 'og-image.jpg'));

console.log('  generated apple-touch-icon, favicon, PWA icons and og-image');
console.log('Logo optimisation complete.');
