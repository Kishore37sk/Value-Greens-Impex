/**
 * Downloads the chosen Pexels photographs into a staging folder.
 *
 * Pexels' CDN serves any photo from its numeric id, so only the id is needed:
 *   https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg
 *
 * Every photo here is used under the Pexels License, which permits free
 * commercial use with no attribution required. Sources are recorded in
 * IMAGE-CREDITS.md so the provenance of each file stays traceable.
 *
 * Run: node scripts/fetch-photos.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const staging = resolve(root, '.photo-staging');

/** slug -> candidate Pexels ids, best first. */
export const CANDIDATES = {
  // ---- spices -----------------------------------------------------------
  'cumin-seeds': [10487762, 35809378, 5774814],
  'coriander-seeds': [5502773, 14430641, 5988179],
  'fennel-seeds': [5988041, 735719, 16858849],
  'fenugreek-seeds': [5987968, 35156984, 27867128],
  'mustard-seeds': [5988321, 18346906, 35809379],
  turmeric: [6220707, 6220710],
  'red-chilli': [6902055, 9892322, 6823275],
  'black-pepper': [8559086, 5001423, 5244105],
  cardamom: [6086300, 8217944],
  'cinnamon-cassia': [31665263, 10369972, 14381804],
  cloves: [6087276, 12142752, 35783031],
  'spice-powders': [31280796, 7208238, 6808985],

  // ---- garments ---------------------------------------------------------
  'cotton-garments': [11733651, 39493027, 5908251],
  't-shirts': [11671964, 12039633, 17315934],
  shirts: [17315934, 264726, 965632],
  trousers: [7764609, 4109797, 24513121],
  kurtis: [28512787, 28213774, 36311379],
  sarees: [38890438, 33433875, 5439054],
  'home-textiles': [39427053, 4210372, 271711],
  kidswear: [28259750, 15625985, 28259743],
};

const url = (id, ext) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&w=1800`;

async function tryDownload(id) {
  for (const ext of ['jpeg', 'png', 'jpg']) {
    try {
      const res = await fetch(url(id, ext), {
        headers: { 'User-Agent': 'Mozilla/5.0 ValueGreensImpexSiteBuild/1.0' },
      });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 8000) continue; // an error page, not a photo
      return buf;
    } catch {
      /* try the next extension */
    }
  }
  return null;
}

await mkdir(staging, { recursive: true });

const results = [];
for (const [slug, ids] of Object.entries(CANDIDATES)) {
  for (let i = 0; i < ids.length; i += 1) {
    const id = ids[i];
    const buf = await tryDownload(id);
    if (buf) {
      const file = resolve(staging, `${slug}__${i}__${id}.jpg`);
      await writeFile(file, buf);
      results.push({ slug, rank: i, id, bytes: buf.length, ok: true });
      console.log(`  ok   ${slug} #${i} (id ${id}) ${(buf.length / 1024).toFixed(0)} KB`);
    } else {
      results.push({ slug, rank: i, id, ok: false });
      console.log(`  MISS ${slug} #${i} (id ${id})`);
    }
  }
}

await writeFile(resolve(staging, 'manifest.json'), JSON.stringify(results, null, 2));
const ok = results.filter((r) => r.ok).length;
console.log(`\n${ok}/${results.length} candidates downloaded into .photo-staging/`);
