import { defineField, defineType } from 'sanity';

export const technology = defineType({
  name: 'technology',
  title: 'Technologie',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse de la page',
      description: 'Générée à partir du nom : /technologies/nom-de-la-technologie',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Description courte',
      description: 'Une phrase, affichée sur la carte de la page d’accueil.',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(140).warning('Au-delà de 140 caractères, la carte risque d’être chargée.'),
    }),
    defineField({
      name: 'longDescription',
      title: 'Description longue',
      description: 'Affichée sur la page de la technologie. Laisser une ligne vide entre deux paragraphes.',
      type: 'text',
      rows: 8,
    }),
    defineField({
      name: 'icon',
      title: 'Icône',
      description: 'SVG de préférence (ou PNG/WebP à fond transparent). Affichée en bas à droite de la carte et sur la page de la technologie.',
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
      title: "Ordre d'affichage",
      description: 'Les plus petits nombres apparaissent en premier. La première technologie a la grande carte.',
      type: 'number',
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
