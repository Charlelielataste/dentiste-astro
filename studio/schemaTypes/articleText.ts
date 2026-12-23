import { defineArrayMember, defineType } from 'sanity';

/**
 * Rich text for the advice articles: like richText, plus a second heading level and a highlighted box,
 * as the articles are longer and split into sections.
 */
export const articleText = defineType({
  name: 'articleText',
  title: "Texte d'article",
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraphe', value: 'normal' },
        { title: 'Intertitre', value: 'h2' },
        { title: 'Sous-intertitre', value: 'h3' },
        { title: 'Encadré', value: 'blockquote' },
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
