import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const INPUT_DIR = path.resolve('raw-assets');
const OUTPUT_DIR = path.resolve('public/images');

const SPECS = [
  { name: 'hero-desktop', width: 1920, quality: 82, avif: true, variants: [1280] },
  { name: 'hero-mobile', width: 960, quality: 80, avif: true, variants: [640] },
  { name: 'about-trainer', width: 1080, quality: 80, avif: true, variants: [720] },
  { name: 'about-interior', width: 960, quality: 80, avif: true, variants: [640] },
  { name: 'program-strength', width: 1080, quality: 80, avif: true, variants: [720] },
  { name: 'gallery-1-floor', width: 1600, quality: 80, avif: true, variants: [960] },
  { name: 'gallery-2-dumbbells', width: 1600, quality: 80, avif: true, variants: [960] },
  { name: 'trial-athlete', width: 1920, quality: 78, avif: true, variants: [1080] },
  // Drop-in targets once dedicated photography is added to raw-assets/
  { name: 'program-personal', width: 1080, quality: 80, avif: true, variants: [720], optional: true },
  { name: 'program-functional', width: 1080, quality: 80, avif: true, variants: [720], optional: true },
  { name: 'program-weight', width: 1080, quality: 80, avif: true, variants: [720], optional: true },
  { name: 'gallery-3-cardio', width: 1600, quality: 80, avif: true, variants: [960], optional: true },
  { name: 'gallery-4-functional', width: 1600, quality: 80, avif: true, variants: [960], optional: true },
  { name: 'gallery-5-recovery', width: 1600, quality: 80, avif: true, variants: [960], optional: true },
];

async function findInputFile(baseName) {
  const exts = ['.png', '.jpg', '.jpeg', '.webp'];
  for (const ext of exts) {
    const candidate = path.join(INPUT_DIR, `${baseName}${ext}`);
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // continue
    }
  }
  return null;
}

async function writeResponsiveSet(pipelineFactory, baseName, width, variants, quality, avif) {
  const rows = [];
  const widths = [width, ...(variants ?? [])];
  for (const w of widths) {
    const suffix = w === width ? '' : `-${w}`;
    const webpOut = path.join(OUTPUT_DIR, `${baseName}${suffix}.webp`);
    const info = await pipelineFactory(w)
      .webp({ quality, effort: 5 })
      .toFile(webpOut);
    rows.push({ file: path.basename(webpOut), w: info.width, h: info.height, kb: (info.size / 1024).toFixed(1) });

    if (avif && w === width) {
      const avifOut = path.join(OUTPUT_DIR, `${baseName}.avif`);
      const avifInfo = await pipelineFactory(w)
        .avif({ quality: 58, effort: 4 })
        .toFile(avifOut);
      rows.push({ file: path.basename(avifOut), w: avifInfo.width, h: avifInfo.height, kb: (avifInfo.size / 1024).toFixed(1) });
    }
  }
  return rows;
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const results = [];
  const found = new Set();

  for (const spec of SPECS) {
    const inputPath = await findInputFile(spec.name);
    if (!inputPath) {
      if (!spec.optional) console.warn(`MISSING REQUIRED: ${spec.name}`);
      continue;
    }
    found.add(spec.name);
    const rows = await writeResponsiveSet(
      (w) => sharp(inputPath).rotate().resize({ width: w, withoutEnlargement: true }),
      spec.name,
      spec.width,
      spec.variants,
      spec.quality,
      spec.avif
    );
    results.push(...rows);
  }

  // Cohesive temporary derivatives from our own generated shoot when dedicated files are absent
  if (!found.has('program-personal') && found.has('about-trainer')) {
    const src = await findInputFile('about-trainer');
    const rows = await writeResponsiveSet(
      (w) =>
        sharp(src)
          .rotate()
          .resize({ width: w, height: Math.round((w * 4) / 3), fit: 'cover', position: 'north' })
          .modulate({ brightness: 0.94, saturation: 0.88 }),
      'program-personal-temp',
      1080,
      [720],
      80,
      true
    );
    results.push(...rows);
  }

  if (!found.has('program-functional') && found.has('gallery-1-floor')) {
    const src = await findInputFile('gallery-1-floor');
    const rows = await writeResponsiveSet(
      (w) =>
        sharp(src)
          .rotate()
          .resize({ width: w, height: Math.round((w * 4) / 3), fit: 'cover', position: 'west' })
          .modulate({ brightness: 0.72, saturation: 0.72 }),
      'program-functional-temp',
      1080,
      [720],
      78,
      true
    );
    results.push(...rows);
  }

  if (!found.has('program-weight') && found.has('trial-athlete')) {
    const src = await findInputFile('trial-athlete');
    const rows = await writeResponsiveSet(
      (w) =>
        sharp(src)
          .rotate()
          .resize({ width: w, height: Math.round((w * 4) / 3), fit: 'cover', position: 'left' })
          .modulate({ brightness: 0.86, saturation: 0.8 }),
      'program-weight-temp',
      1080,
      [720],
      80,
      true
    );
    results.push(...rows);
  }

  if (found.has('about-interior')) {
    const src = await findInputFile('about-interior');
    const rows = await writeResponsiveSet(
      (w) =>
        sharp(src)
          .rotate()
          .resize({ width: w, height: Math.round((w * 9) / 16), fit: 'cover', position: 'south' }),
      'gallery-bench-corner',
      1600,
      [960],
      80,
      true
    );
    results.push(...rows);
  }

  console.table(results);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
