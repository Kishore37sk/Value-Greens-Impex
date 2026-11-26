/**
 * Turns the staged photographs into the responsive WebP files the site ships.
 *
 * Three square crops per product, matched to how each is actually displayed:
 *   <slug>-sm.webp    400px — nav thumbnails and specimen tiles
 *   <slug>.webp       800px — product cards (covers 2x on a normal grid)
 *   <slug>-lg.webp   1300px — category covers only, which run near full width
 *
 * Square masters are deliberate: the same photo appears at 1:1 (thumbnails),
 * 5:4 (product cards) and 4:3 (category covers), and a square source crops
 * gracefully into all three under object-cover.
 *
 * These are photographs, so resolution — not the quality slider — is what
 * governs file size; dropping quality from 76 to 56 saves barely 25% on
 * texture-dense images like dried chillies.
 *
 * Run: node scripts/build-product-images.mjs
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const staging = resolve(root, '.photo-staging');

/**
 * slug -> { id, category, credit }
 * Every photo is used under the Pexels License (free commercial use, no
 * attribution required). Credits are recorded anyway — see IMAGE-CREDITS.md.
 */
export const CHOSEN = {
  // `wide: true` also emits the 1300px file, for the two products used as
  // full-width category covers on the home and products pages.
  // ---- spices -----------------------------------------------------------
  'cumin-seeds': { id: 35809378, category: 'spices' },
  'coriander-seeds': { id: 14430641, category: 'spices' },
  'fennel-seeds': { id: 5988041, category: 'spices' },
  'fenugreek-seeds': { id: 5987968, category: 'spices' },
  'mustard-seeds': { id: 5988321, category: 'spices' },
  turmeric: { id: 6220707, category: 'spices' },
  'red-chilli': { id: 6902055, category: 'spices', wide: true },
  'black-pepper': { id: 8559086, category: 'spices' },
  // cardamom: supplied by the client (WhatsApp photo, Nov 2026) — not from
  // Pexels, so it is left out here to stop a re-run overwriting it.
  'cinnamon-cassia': { id: 31665263, category: 'spices' },
  cloves: { id: 6087276, category: 'spices' },
  'spice-powders': { id: 31280796, category: 'spices' },

  // ---- garments ---------------------------------------------------------
  'cotton-garments': { id: 39493027, category: 'garments' },
  't-shirts': { id: 8346214, category: 'garments' },
  shirts: { id: 17315934, category: 'garments' },
  trousers: { id: 4109797, category: 'garments' },
  kurtis: { id: 28512787, category: 'garments' },
  sarees: { id: 38890438, category: 'garments', wide: true },
  'home-textiles': { id: 4210372, category: 'garments' },
  kidswear: { id: 28259743, category: 'garments' },
};

const files = await readdir(staging);
const findStaged = (id) => files.find((f) => f.includes(`__${id}.jpg`) || f.endsWith(`_${id}.jpg`));

const report = [];

for (const [slug, { id, category, wide }] of Object.entries(CHOSEN)) {
  const file = findStaged(id);
  if (!file) {
    console.log(`  MISSING staged file for ${slug} (id ${id})`);
    continue;
  }

  const outDir = resolve(root, 'public/images', category);
  await mkdir(outDir, { recursive: true });

  const src = resolve(staging, file);
  const meta = await sharp(src).metadata();

  const variants = [
    ['-sm', 400, 74],
    ['', 800, 72],
  ];
  if (wide) variants.push(['-lg', 1300, 70]);

  for (const [suffix, size, quality] of variants) {
    await sharp(src)
      .resize(size, size, { fit: 'cover', position: 'centre' })
      .webp({ quality, effort: 6 })
      .toFile(resolve(outDir, `${slug}${suffix}.webp`));
  }

  report.push({ slug, category, id, wide: Boolean(wide), source: `${meta.width}x${meta.height}` });
  console.log(`  ${category}/${slug}  <- pexels ${id}  (source ${meta.width}x${meta.height})`);
}

await writeFile(
  resolve(root, 'public/images/manifest.json'),
  JSON.stringify({ license: 'Pexels License', generated: new Date().toISOString(), images: report }, null, 2),
);

console.log(`\n${report.length} products imaged.`);
