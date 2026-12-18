import { defineField, defineType } from 'sanity';

export const technologie = defineType({
  name: 'technologie',
  title: 'Technologie',
  type: 'document',
  fields: [
    defineField({
      name: 'nom',
      title: 'Nom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse de la page',
      description: 'Générée à partir du nom : /technologies/nom-de-la-technologie',
      type: 'slug',
      options: { source: 'nom', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'descriptionCourte',
      title: 'Description courte',
      description: 'Une phrase, affichée sur la carte de la page d’accueil.',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(140).warning('Au-delà de 140 caractères, la carte risque d’être chargée.'),
    }),
    defineField({
      name: 'descriptionLongue',
      title: 'Description longue',
      description: 'Affichée sur la page de la technologie. Laisser une ligne vide entre deux paragraphes.',
      type: 'text',
      rows: 8,
    }),
    defineField({
      name: 'icone',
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
      name: 'ordre',
      title: "Ordre d'affichage",
      description: 'Les plus petits nombres apparaissent en premier. La première technologie a la grande carte.',
      type: 'number',
    }),
  ],
  orderings: [
    {
      title: "Ordre d'affichage",
      name: 'ordreAsc',
      by: [{ field: 'ordre', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'nom', ordre: 'ordre', media: 'icone' },
    prepare: ({ title, ordre, media }) => ({
      title,
      subtitle: ordre != null ? `Position ${ordre}` : undefined,
      media,
    }),
  },
});
