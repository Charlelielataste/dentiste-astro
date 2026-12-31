/**
 * Fills the dataset with demo content for the dental practice (team, technologies, specialties with their treatments
 * and two demo before / after pairs, advice)
 * and the office photo of the Configuration. Banner, pop-up and exceptional closure are left to the Studio.
 *
 *   npx sanity exec scripts/seed.ts --with-user-token            # create / update
 *   npx sanity exec scripts/seed.ts --with-user-token -- --clean # delete seed documents only
 *   npx sanity exec scripts/seed.ts -- --dry-run                 # write nothing: JSON + PDFs in a temp folder
 *
 * Every document id starts with "seed-" and is written with createOrReplace, so the script can be re-run
 * safely: documents entered by hand in the Studio are never touched, except the office photo of the Configuration
 * (only that field is set; --clean leaves it). Seed documents that are no longer in
 * seed/data.ts (removed member, renamed type…) are deleted in the same transaction.
 * Files that only seed documents used and that the new run no longer uses (advice PDFs printed again,
 * replaced icons or photos) are deleted afterwards, so the media library keeps no leftovers.
 * Advice PDFs are printed from the article text with headless Chrome (override the path with CHROME_PATH).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCliClient } from 'sanity/cli';
import { makeBeforeAfter } from '../seed/beforeAfter';
import { blocksToHtml, resetKeys } from '../seed/blocks';
import { advice, members, officePhoto, specialties, specialtyTreatments, technologies } from '../seed/data';

const client = getCliClient({ apiVersion: '2025-08-15' });
const seedDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'seed');
const CHROME_PATH = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const dryRun = process.argv.includes('--dry-run');
const dryRunDir = dryRun ? mkdtempSync(join(tmpdir(), 'seed-dry-run-')) : '';

const assetCache = new Map<string, string>();

const ASSET_TYPES = '["sanity.imageAsset", "sanity.fileAsset"]';
const SEED_DOCS = '(_id match "seed-*" || _id match "drafts.seed-*")';

/** Uploads a file once per run (Sanity also dedupes identical files) and returns its asset id. */
async function uploadAsset(type: 'image' | 'file', cacheKey: string, load: () => Promise<Buffer>, filename: string, contentType?: string) {
  const cached = assetCache.get(cacheKey);
  if (cached) return cached;
  if (dryRun) {
    // Images are not downloaded; generated files (PDFs) are saved for review.
    if (type === 'file') writeFileSync(join(dryRunDir, filename), await load());
    assetCache.set(cacheKey, `dry-run-${filename}`);
    return `dry-run-${filename}`;
  }
  const asset = await client.assets.upload(type, await load(), { filename, contentType });
  assetCache.set(cacheKey, asset._id);
  return asset._id;
}

async function downloadPexels(id: number, width = 1800): Promise<Buffer> {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Pexels photo ${id}: HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

async function pexels(id: number): Promise<string> {
  return uploadAsset('image', `pexels-${id}`, () => downloadPexels(id), `pexels-${id}.jpg`, 'image/jpeg');
}

const imageField = (assetId: string, alt: string) => ({ _type: 'image', asset: { _type: 'reference', _ref: assetId }, alt });

/** Before / after photos of a specialty, both made from one Pexels photo (downloaded once, and not at all in a dry run). */
async function beforeAfterFields(slug: string, spec: Parameters<typeof makeBeforeAfter>[1]) {
  let pair: ReturnType<typeof makeBeforeAfter> | undefined;
  const load = (side: 'before' | 'after') => async () => {
    pair ??= downloadPexels(spec.photo, 2400).then((photo) => makeBeforeAfter(photo, spec));
    return (await pair)[side];
  };
  const upload = (side: 'before' | 'after') =>
    uploadAsset('image', `${slug}-${side}`, load(side), `${slug}-${side === 'before' ? 'avant' : 'apres'}.jpg`, 'image/jpeg');
  return {
    beforePhoto: imageField(await upload('before'), spec.beforeAlt),
    afterPhoto: imageField(await upload('after'), spec.afterAlt),
  };
}

function printPdf(title: string, category: string, html: string): Buffer {
  const dir = mkdtempSync(join(tmpdir(), 'seed-pdf-'));
  try {
    const page = join(dir, 'page.html');
    const output = join(dir, 'page.pdf');
    writeFileSync(
      page,
      `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${title}</title><style>
        @page { size: A4; margin: 22mm 20mm; }
        body { font: 11.5pt/1.6 -apple-system, "Helvetica Neue", Arial, sans-serif; color: #0A2358; }
        header { border-bottom: 2px solid #54A2D9; padding-bottom: 10px; margin-bottom: 22px; }
        header small { color: #2759A5; text-transform: uppercase; letter-spacing: .08em; font-weight: 600; }
        h1 { font-size: 22pt; margin: 6px 0 0; }
        h2 { font-size: 14pt; color: #2759A5; margin: 22px 0 6px; }
        ul, ol { padding-left: 20px; } li { margin: 3px 0; }
        blockquote { margin: 18px 0; padding: 10px 14px; border-left: 4px solid #54A2D9; background: #EEF6FD; }
        blockquote p { margin: 0; }
        footer { margin-top: 30px; font-size: 9pt; color: #5b6b87; }
      </style></head><body>
        <header><small>Cabinet dentaire · ${category}</small><h1>${title}</h1></header>
        ${html}
        <footer>Fiche d’information générale : les consignes de votre praticien restent prioritaires.</footer>
      </body></html>`,
    );
    execFileSync(CHROME_PATH, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${output}`, page], {
      stdio: 'ignore',
    });
    return readFileSync(output);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function buildDocuments() {
  const docs: Array<Record<string, unknown> & { _id: string; _type: string }> = [];

  for (const [index, m] of members.entries()) {
    resetKeys();
    docs.push({
      _id: `seed-member-${m.slug}`,
      _type: 'member',
      category: m.category,
      firstName: m.firstName,
      lastName: m.lastName,
      slug: { _type: 'slug', current: m.slug },
      photo: imageField(await pexels(m.photo), m.alt),
      specialties: m.specialties,
      description: m.description(),
      sortOrder: index + 1,
    });
  }

  for (const [index, t] of technologies.entries()) {
    resetKeys();
    docs.push({
      _id: `seed-technology-${t.slug}`,
      _type: 'technology',
      name: t.name,
      slug: { _type: 'slug', current: t.slug },
      shortDescription: t.shortDescription,
      longDescription: t.longDescription(),
      image: imageField(await pexels(t.photo), t.alt),
      highlighted: t.highlighted,
      ...(t.learnMoreUrl && { learnMoreUrl: t.learnMoreUrl }),
      sortOrder: index + 1,
    });
  }

  for (const [index, t] of specialties.entries()) {
    resetKeys();
    const iconPath = join(seedDir, 'icons', t.icon);
    const iconId = await uploadAsset('image', iconPath, async () => readFileSync(iconPath), t.icon, 'image/png');
    docs.push({
      _id: `seed-specialty-${t.slug}`,
      _type: 'specialty',
      name: t.name,
      slug: { _type: 'slug', current: t.slug },
      shortDescription: t.shortDescription,
      longDescription: t.longDescription(),
      icon: imageField(iconId, t.iconAlt),
      ...(t.beforeAfter && (await beforeAfterFields(t.slug, t.beforeAfter))),
      sortOrder: index + 1,
      faq: t.faq.map((item, i) => ({ _type: 'faqItem', _key: `faq${i}`, ...item })),
      treatments: (specialtyTreatments[t.slug] ?? []).map(([name, description], i) => ({
        _type: 'treatment',
        _key: `treatment${i}`,
        name,
        description,
      })),
    });
  }

  const categoryTitle = { postOperative: 'Post-opératoire', hygiene: 'Hygiène' } as const;
  if (advice.some((a) => a.pdf) && !existsSync(CHROME_PATH)) {
    throw new Error(`Chrome not found at ${CHROME_PATH}: set CHROME_PATH to print the advice PDFs.`);
  }
  for (const a of advice) {
    resetKeys();
    const body = a.body();
    const doc: (typeof docs)[number] = {
      _id: `seed-advice-${a.slug}`,
      _type: 'advice',
      title: a.title,
      slug: { _type: 'slug', current: a.slug },
      category: a.category,
      publishedAt: a.publishedAt,
      excerpt: a.excerpt,
      body,
    };
    if (a.videoUrl) doc.videoUrl = a.videoUrl;
    if (a.pdf) {
      const pdfId = await uploadAsset(
        'file',
        `pdf-${a.slug}`,
        async () => printPdf(a.title, categoryTitle[a.category], blocksToHtml(body)),
        `${a.slug}.pdf`,
        'application/pdf',
      );
      doc.pdf = { _type: 'file', asset: { _type: 'reference', _ref: pdfId } };
    }
    docs.push(doc);
  }

  return docs;
}

async function seed() {
  console.log('Preparing documents and uploading assets…');
  const docs = await buildDocuments();
  const officeImage = imageField(await pexels(officePhoto.photo), officePhoto.alt);
  if (dryRun) {
    writeFileSync(join(dryRunDir, 'documents.json'), JSON.stringify(docs, null, 2));
    return console.log(`Dry run: ${docs.length} documents and the PDFs written to ${dryRunDir}`);
  }
  const ids = new Set(docs.map((doc) => doc._id));
  // A Studio draft of a document still seeded is kept: only drafts of removed documents go.
  const stale = (await client.fetch<string[]>(`*[_id match "seed-*" || _id match "drafts.seed-*"]._id`)).filter(
    (id) => !ids.has(id.replace(/^drafts\./, '')),
  );
  // Files used by seed documents before this run: those left unused afterwards are deleted below.
  const previousAssets = await client.fetch<string[]>(
    `*[_type in ${ASSET_TYPES} && count(*[references(^._id) && ${SEED_DOCS}]) > 0]._id`,
  );
  const transaction = client.transaction();
  for (const doc of docs) transaction.createOrReplace(doc);
  for (const id of stale) transaction.delete(id);
  // Singleton written in the Studio: only its office photo is set, the other settings stay as they are.
  transaction.createIfNotExists({ _id: 'configuration', _type: 'configuration' });
  transaction.patch('configuration', (patch) => patch.set({ officePhoto: officeImage }));
  await transaction.commit();
  if (stale.length > 0) console.log(`Deleted ${stale.length} seed documents no longer in seed/data.ts:`, stale);
  await deleteUnusedAssets(previousAssets);
  const counts = docs.reduce<Record<string, number>>((acc, d) => ({ ...acc, [d._type]: (acc[d._type] ?? 0) + 1 }), {});
  console.log('Seed done:', counts);
}

/** Deletes the given files that no document references any more (a file entered in the Studio is never in the list). */
async function deleteUnusedAssets(candidates: string[]) {
  if (candidates.length === 0) return;
  const unused = await client.fetch<string[]>(`*[_id in $ids && count(*[references(^._id)]) == 0]._id`, { ids: candidates });
  if (unused.length === 0) return;
  const transaction = client.transaction();
  for (const id of unused) transaction.delete(id);
  await transaction.commit();
  console.log(`Deleted ${unused.length} files no longer used by the seed.`);
}

async function clean() {
  const ids = await client.fetch<string[]>(`*[_id match "seed-*" || _id match "drafts.seed-*"]._id`);
  if (ids.length === 0) return console.log('No seed documents to delete.');
  const transaction = client.transaction();
  for (const id of ids) transaction.delete(id);
  await transaction.commit();
  console.log(`Deleted ${ids.length} seed documents (uploaded files stay in the media library).`);
}

const run = process.argv.includes('--clean') ? clean : seed;
run().catch((error) => {
  console.error(error);
  process.exit(1);
});
