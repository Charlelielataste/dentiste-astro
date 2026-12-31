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
      title: 'Introduction',
      description: 'Une phrase, affichée sur la carte de la page d’accueil et en tête de la page de la technologie.',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(140).warning('Au-delà de 140 caractères, la carte risque d’être chargée.'),
    }),
    defineField({
      name: 'longDescription',
      title: 'Description longue',
      description: 'Affichée sur la page de la technologie.',
      type: 'richText',
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      description: 'Format paysage. Affichée en fond de la carte de la page d’accueil et sur la page de la technologie (recadrée en 4:3 autour du point focal).',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          description: 'Décrit la photo pour les lecteurs d’écran (ex. « Scanner intra-oral posé sur le fauteuil »).',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'learnMoreUrl',
      title: 'Lien « En savoir plus »',
      description:
        'Page externe sur la technologie (site du fabricant, par exemple), ouverte dans un nouvel onglet. Sans lien, le cadre « Intéressé(e) par cette technologie ? » n’est pas affiché.',
      type: 'url',
      validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'highlighted',
      title: 'Carte bleue',
      description: 'Affiche la carte de la page d’accueil sur fond bleu. Sinon, elle est blanche.',
      type: 'boolean',
      initialValue: false,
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
    select: { title: 'name', sortOrder: 'sortOrder', media: 'image' },
    prepare: ({ title, sortOrder, media }) => ({
      title,
      subtitle: sortOrder != null ? `Position ${sortOrder}` : undefined,
      media,
    }),
  },
});
