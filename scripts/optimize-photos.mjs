// Optimise vos photos : déposez vos JPG dans src/assets/photos/ (mêmes noms),
// puis lancez `npm run photos`. Génère des versions WebP en 3 largeurs
// (src/assets/photos/opt/) + un JPG de secours compressé.
import sharp from 'sharp';
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, parse } from 'node:path';

const dir = new URL('../src/assets/photos/', import.meta.url).pathname;
const out = join(dir, 'opt');
mkdirSync(out, { recursive: true });
export const WIDTHS = [480, 960, 1600];
const manifest = {};
for (const f of readdirSync(dir).filter((x) => /\.(jpe?g|png|webp)$/i.test(x))) {
  const { name } = parse(f);
  const img = sharp(join(dir, f)).rotate(); // respecte l'orientation EXIF
  const meta = await img.metadata();
  const ratio = meta.height / meta.width;
  manifest[f] = { w: meta.width, h: meta.height, widths: [] };
  for (const w of WIDTHS) {
    if (w > meta.width && w !== WIDTHS[0]) continue;
    await img.clone().resize({ width: w }).webp({ quality: 74 }).toFile(join(out, `${name}-${w}.webp`));
    manifest[f].widths.push(w);
  }
  await img.clone().resize({ width: Math.min(1600, meta.width) }).jpeg({ quality: 76, mozjpeg: true }).toFile(join(out, `${name}.jpg`));
  manifest[f].ratio = ratio;
}
writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`✓ ${Object.keys(manifest).length} photos optimisées`);
