import { defineArrayMember, defineType } from 'sanity';

/**
 * Rich text (WYSIWYG) shared by the long texts: paragraphs, subheadings, lists, bold, italic, links.
 * Kept deliberately small so the site's typography stays consistent.
 */
export const richText = defineType({
  name: 'richText',
  title: 'Texte riche',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraphe', value: 'normal' },
        { title: 'Intertitre', value: 'h3' },
      ],
      lists: [
        { title: 'Liste à puces', value: 'bullet' },
        { title: 'Liste numérotée', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Gras', value: 'strong' },
          { title: 'Italique', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            title: 'Lien',
            type: 'object',
            fields: [
              {
                name: 'href',
                title: 'Adresse',
                description: 'Ex. https://…, /specialites/implantologie, mailto:… ou tel:…',
                type: 'url',
                validation: (rule) =>
                  rule.required().uri({ allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel'] }),
              },
            ],
          },
        ],
      },
    }),
  ],
});
