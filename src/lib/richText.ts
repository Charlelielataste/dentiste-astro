/**
 * Rich text from Sanity (Portable Text), rendered to HTML at build time.
 * Also accepts plain text (local data, or Sanity documents not migrated yet): paragraphs separated by a blank line.
 */
import { toHTML, escapeHTML } from '@portabletext/to-html';
import type { PortableTextBlock } from '@portabletext/types';

export type RichText = string | PortableTextBlock[];

const isExternal = (href: string) => /^https?:\/\//.test(href);

const splitParagraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

export function richTextToHtml(value: RichText | null | undefined): string {
  if (!value) return '';
  if (typeof value === 'string') return splitParagraphs(value).map((p) => `<p>${escapeHTML(p)}</p>`).join('');
  return toHTML(value, {
    components: {
      marks: {
        link: ({ children, value: mark }) => {
          const href = escapeHTML(String(mark?.href ?? ''));
          const external = isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `<a href="${href}"${external}>${children}</a>`;
        },
      },
    },
  });
}

/** Plain text version (meta descriptions). */
export function richTextToPlain(value: RichText | null | undefined): string {
  if (!value) return '';
  if (typeof value === 'string') return splitParagraphs(value).join(' ');
  return value
    .map((block) => (Array.isArray(block.children) ? block.children.map((c) => ('text' in c ? c.text : '')).join('') : ''))
    .filter(Boolean)
    .join(' ');
}
