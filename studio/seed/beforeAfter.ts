/**
 * Demo before / after pair for a specialty, made from a single stock photo: the photo is the "after",
 * and the "before" is the same frame with the teeth stained yellow. Placeholder until the practice
 * provides real (consented) patient photos.
 * The output is deterministic, so re-running the seed uploads the same files (no duplicates in Sanity).
 */
import sharp from 'sharp';

export interface SeedBeforeAfter {
  /** Pexels photo id: a close-up smile, landscape. */
  photo: number;
  /** 4:3 frame cut out of the photo, as fractions of its size (left, top, width). Default: the whole photo, centred. */
  crop?: { x: number; y: number; w: number };
  /** Box around the teeth, as fractions of the 4:3 frame (x0, y0, x1, y1): the stain fades out on the inscribed ellipse. */
  teeth: [number, number, number, number];
  /** Stain strength, 0 to 1. */
  stain: number;
  beforeAlt: string;
  afterAlt: string;
}

const WIDTH = 1600;
const HEIGHT = 1200;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

export async function makeBeforeAfter(source: Buffer, spec: SeedBeforeAfter): Promise<{ before: Buffer; after: Buffer }> {
  let frame = sharp(source).removeAlpha();
  if (spec.crop) {
    const { width = 0, height = 0 } = await frame.metadata();
    const w = Math.round(width * spec.crop.w);
    const h = Math.min(Math.round((w * 3) / 4), height);
    frame = sharp(await frame.extract({ left: Math.round(width * spec.crop.x), top: Math.round(height * spec.crop.y), width: w, height: h }).toBuffer());
  }
  const after = await frame.resize(WIDTH, HEIGHT, { fit: 'cover' }).jpeg({ quality: 88 }).toBuffer();

  const { data, info } = await sharp(after).raw().toBuffer({ resolveWithObject: true });
  const [x0, y0, x1, y1] = spec.teeth;
  const cx = ((x0 + x1) / 2) * info.width;
  const cy = ((y0 + y1) / 2) * info.height;
  const rx = ((x1 - x0) / 2) * info.width;
  const ry = ((y1 - y0) / 2) * info.height;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const zone = clamp((1 - Math.hypot((x - cx) / rx, (y - cy) / ry)) / 0.12);
      if (zone === 0) continue;
      const i = (y * info.width + x) * info.channels;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const max = Math.max(r, g, b);
      const saturation = max ? (max - Math.min(r, g, b)) / max : 0;
      // Teeth are bright and nearly neutral: lips, gums and skin are left as they are
      const weight = zone * spec.stain * clamp((max / 255 - 0.56) / 0.16) * clamp((0.34 - saturation) / 0.14);
      data[i] = r - weight * 16;
      data[i + 1] = g - weight * 36;
      data[i + 2] = b - weight * 80;
    }
  }
  const before = await sharp(data, { raw: info }).jpeg({ quality: 88 }).toBuffer();
  return { before, after };
}
