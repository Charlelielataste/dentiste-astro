/**
 * Tiny builders for Portable Text, so the seed content stays readable.
 * Inline `**bold**` and `*italic*` are turned into strong / em marks.
 */

export type Span = { _type: 'span'; _key: string; text: string; marks: string[] };
export type Block = {
  _type: 'block';
  _key: string;
  style: string;
  markDefs: never[];
  children: Span[];
  listItem?: 'bullet' | 'number';
  level?: number;
};

let counter = 0;
const key = () => `k${(counter++).toString(36).padStart(5, '0')}`;

/** Restart key numbering so every document gets the same keys on each run. */
export function resetKeys(): void {
  counter = 0;
}

function spans(text: string): Span[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).filter(Boolean);
  return parts.map((part) => {
    if (part.startsWith('**')) return { _type: 'span', _key: key(), text: part.slice(2, -2), marks: ['strong'] };
    if (part.startsWith('*')) return { _type: 'span', _key: key(), text: part.slice(1, -1), marks: ['em'] };
    return { _type: 'span', _key: key(), text: part, marks: [] };
  });
}

const block = (style: string, text: string, listItem?: 'bullet' | 'number'): Block => ({
  _type: 'block',
  _key: key(),
  style,
  markDefs: [],
  children: spans(text),
  ...(listItem ? { listItem, level: 1 } : {}),
});

const p = (text: string) => [block('normal', text)];
const h2 = (text: string) => [block('h2', text)];
const h3 = (text: string) => [block('h3', text)];
const quote = (text: string) => [block('blockquote', text)];
const ul = (items: string[]) => items.map((item) => block('normal', item, 'bullet'));
const ol = (items: string[]) => items.map((item) => block('normal', item, 'number'));

/** Lazily built rich text: keys are generated when the document is built. */
export type Rich = () => Block[];
export const rich = (...parts: Array<() => Block[]>): Rich => () => parts.flatMap((part) => part());

/** Same builders, deferred so key numbering follows document order. */
export const P = (text: string) => () => p(text);
export const H2 = (text: string) => () => h2(text);
export const H3 = (text: string) => () => h3(text);
export const QUOTE = (text: string) => () => quote(text);
export const UL = (items: string[]) => () => ul(items);
export const OL = (items: string[]) => () => ol(items);

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Minimal Portable Text → HTML, used to print the advice PDFs. */
export function blocksToHtml(blocks: Block[]): string {
  let html = '';
  let openList: string | null = null;
  for (const b of blocks) {
    const inner = b.children
      .map((s) => s.marks.reduce((acc, mark) => (mark === 'strong' ? `<strong>${acc}</strong>` : `<em>${acc}</em>`), escapeHtml(s.text)))
      .join('');
    const listTag = b.listItem === 'number' ? 'ol' : b.listItem === 'bullet' ? 'ul' : null;
    if (openList && openList !== listTag) {
      html += `</${openList}>`;
      openList = null;
    }
    if (listTag) {
      if (!openList) {
        html += `<${listTag}>`;
        openList = listTag;
      }
      html += `<li>${inner}</li>`;
      continue;
    }
    const tag = b.style === 'normal' ? 'p' : b.style;
    html += tag === 'blockquote' ? `<blockquote><p>${inner}</p></blockquote>` : `<${tag}>${inner}</${tag}>`;
  }
  if (openList) html += `</${openList}>`;
  return html;
}
