import { defineField, defineType } from 'sanity';

export const member = defineType({
  name: 'member',
  title: "Membre de l'équipe",
  type: 'document',
  fields: [
    defineField({
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      options: {
        list: [
          { title: 'Praticien', value: 'dentist' },
          { title: "Chargé d'accueil", value: 'frontDesk' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'dentist',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'firstName',
      title: 'Prénom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lastName',
      title: 'Nom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse de la page',
      description: 'Générée à partir du prénom et du nom : /equipe/prenom-nom',
      type: 'slug',
      options: {
        source: (doc) => `${doc.firstName ?? ''} ${doc.lastName ?? ''}`,
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          description: 'Décrit la photo pour les lecteurs d’écran (ex. « Portrait du Dr Morel »).',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'specialties',
      title: 'Spécialités',
      description: 'Pour les chargés d’accueil, indiquer le poste (ex. « Secrétaire »).',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 6,
      description: 'Laisser une ligne vide entre deux paragraphes.',
    }),
    defineField({
      name: 'sortOrder',
      title: "Ordre d'affichage",
      description: 'Les plus petits nombres apparaissent en premier.',
      type: 'number',
    }),
  ],
  orderings: [
    {
      title: "Ordre d'affichage",
      name: 'sortOrderAsc',
      by: [
        { field: 'category', direction: 'asc' },
        { field: 'sortOrder', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: { firstName: 'firstName', lastName: 'lastName', category: 'category', media: 'photo' },
    prepare: ({ firstName, lastName, category, media }) => ({
      title: [firstName, lastName].filter(Boolean).join(' '),
      subtitle: category === 'frontDesk' ? "Chargé d'accueil" : 'Praticien',
      media,
    }),
  },
});
