import { defineArrayMember, defineField, defineType } from 'sanity';

/** Photo with its alternative text, cropped around the focal point on the site. */
const photoField = (name: string, title: string, description: string) =>
  defineField({
    name,
    group: 'content',
    title,
    description,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Texte alternatif',
        description: 'Décrit la photo pour les lecteurs d’écran (ex. « Sourire avant la pose des facettes »).',
        type: 'string',
      }),
    ],
  });

export const specialty = defineType({
  name: 'specialty',
  title: 'Spécialité',
  type: 'document',
  groups: [
    { name: 'content', title: 'Contenu', default: true },
    { name: 'treatments', title: 'Traitements' },
    { name: 'faq', title: 'FAQ' },
  ],
  fields: [
    defineField({
      name: 'name',
      group: 'content',
      title: 'Nom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      group: 'content',
      title: 'Adresse de la page',
      description: 'Générée à partir du nom : /specialites/nom-de-la-specialite',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      group: 'content',
      title: 'Introduction',
      description: 'Une phrase, affichée sur la carte de la page d’accueil et en tête de la page de la spécialité.',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(140).warning('Au-delà de 140 caractères, la carte risque d’être chargée.'),
    }),
    defineField({
      name: 'longDescription',
      group: 'content',
      title: 'Description longue',
      description: 'Affichée sur la page de la spécialité.',
      type: 'richText',
    }),
    defineField({
      name: 'icon',
      group: 'content',
      title: 'Icône',
      description:
        'Icône 3D en PNG ou WebP à fond transparent, carrée (512 px ou plus), dans le même style que les autres spécialités. Affichée en couleur sur la carte de la page d’accueil, dans les traitements et sur la page de la spécialité.',
      type: 'image',
      options: { accept: 'image/svg+xml,image/png,image/webp' },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          description: 'Laisser vide si l’icône est purement décorative.',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'sortOrder',
      group: 'content',
      title: "Ordre d'affichage",
      description: 'Les plus petits nombres apparaissent en premier.',
      type: 'number',
    }),
    photoField('beforePhoto', 'Photo avant', 'Affichée à côté de la photo après, au-dessus de la description longue (recadrée en 4:3).'),
    photoField('afterPhoto', 'Photo après', 'Affichée à côté de la photo avant (recadrée en 4:3).'),
    defineField({
      name: 'treatments',
      group: 'treatments',
      title: 'Traitements proposés',
      description:
        "Listés dans la section Traitements de l'accueil et sur la page de la spécialité. Glissez-déposez pour changer l'ordre : sur l'accueil, seuls les premiers s'affichent (trois rangées), les autres sont résumés par « +X soins ».",
      type: 'array',
      of: [
        defineArrayMember({
          name: 'treatment',
          title: 'Traitement',
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Nom', type: 'string', validation: (rule) => rule.required() }),
            defineField({
              name: 'description',
              title: 'Description',
              description: "Une ou deux phrases, affichées au clic sur l'accueil et sur la page de la spécialité.",
              type: 'text',
              rows: 3,
              validation: (rule) => rule.max(180).warning('Au-delà de 180 caractères, le texte risque d’être long à lire.'),
            }),
          ],
          preview: { select: { title: 'name', subtitle: 'description' } },
        }),
      ],
    }),
    defineField({
      name: 'faq',
      group: 'faq',
      title: 'Questions fréquentes',
      description: 'Affichées en accordéon en bas de la page de la spécialité.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'faqItem',
          title: 'Question',
          type: 'object',
          fields: [
            defineField({ name: 'question', title: 'Question', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'answer', title: 'Réponse', type: 'text', rows: 4, validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'question', subtitle: 'answer' } },
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: "Ordre d'affichage",
      name: 'sortOrderAsc',
      by: [{ field: 'sortOrder', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'name', sortOrder: 'sortOrder', media: 'icon' },
    prepare: ({ title, sortOrder, media }) => ({
      title,
      subtitle: sortOrder != null ? `Position ${sortOrder}` : undefined,
      media,
    }),
  },
});
