import { at, defineMigration, set } from 'sanity/migrate';

/**
 * Converts the long plain texts into rich text (Portable Text):
 * - member.description
 * - technology.longDescription
 * Paragraphs, « • » / « 1. » lines and short title lines become paragraphs, list items and subheadings;
 * documents already converted are left as is.
 *
 * Dry run (default, writes nothing): npx sanity migration run rich-text-descriptions
 * Apply:                              npx sanity migration run rich-text-descriptions --no-dry-run
 */
const FIELD_BY_TYPE: Record<string, string> = {
  member: 'description',
  technology: 'longDescription',
};

const randomKey = () => Math.random().toString(36).slice(2, 14);

type Style = 'normal' | 'h3';
type ListItem = 'bullet' | 'number';

const block = (text: string, style: Style = 'normal', listItem?: ListItem) => ({
  _type: 'block',
  _key: randomKey(),
  style,
  markDefs: [],
  ...(listItem ? { listItem, level: 1 } : {}),
  children: [{ _type: 'span', _key: randomKey(), text, marks: [] }],
});

const BULLET = /^[•\-–*]\s+/;
const NUMBERED = /^\d+[.)]\s+/;

/** Short line with no final period: treated as a subheading (e.g. « Comment ça fonctionne »). */
const isHeading = (line: string) => line.length <= 70 && !/[.;,]$/.test(line);

/**
 * Plain text → blocks. Paragraphs are separated by a blank line; inside a paragraph,
 * lines starting with « • » / « - » become bullet items and « 1. » numbered items.
 */
const toBlocks = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .flatMap((paragraph) => {
      const lines = paragraph.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length === 1 && isHeading(lines[0])) return [block(lines[0], 'h3')];
      const hasList = lines.some((l) => BULLET.test(l) || NUMBERED.test(l));
      if (!hasList) return [block(lines.join(' '))];
      return lines.map((line) => {
        if (BULLET.test(line)) return block(line.replace(BULLET, ''), 'normal', 'bullet');
        if (NUMBERED.test(line)) return block(line.replace(NUMBERED, ''), 'normal', 'number');
        return lines.length > 1 && isHeading(line) ? block(line, 'h3') : block(line);
      });
    });

export default defineMigration({
  title: 'Convert long descriptions to rich text',
  documentTypes: Object.keys(FIELD_BY_TYPE),
  migrate: {
    document(doc) {
      const field = FIELD_BY_TYPE[doc._type];
      const value = field ? (doc as Record<string, unknown>)[field] : undefined;
      if (typeof value !== 'string') return;
      return [at(field, set(toBlocks(value)))];
    },
  },
});
