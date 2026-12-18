import { defineField, defineType } from 'sanity';

export const membre = defineType({
  name: 'membre',
  title: "Membre de l'équipe",
  type: 'document',
  fields: [
    defineField({
      name: 'categorie',
      title: 'Catégorie',
      type: 'string',
      options: {
        list: [
          { title: 'Dentiste', value: 'dentiste' },
          { title: 'Accueil', value: 'accueil' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'dentiste',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'prenom',
      title: 'Prénom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'nom',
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
        source: (doc) => `${doc.prenom ?? ''} ${doc.nom ?? ''}`,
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
      name: 'specialites',
      title: 'Spécialités',
      description: 'Pour l’accueil, indiquer le poste (ex. « Secrétaire »).',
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
      name: 'ordre',
      title: "Ordre d'affichage",
      description: 'Les plus petits nombres apparaissent en premier.',
      type: 'number',
    }),
  ],
  orderings: [
    {
      title: "Ordre d'affichage",
      name: 'ordreAsc',
      by: [
        { field: 'categorie', direction: 'desc' },
        { field: 'ordre', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: { prenom: 'prenom', nom: 'nom', categorie: 'categorie', media: 'photo' },
    prepare: ({ prenom, nom, categorie, media }) => ({
      title: [prenom, nom].filter(Boolean).join(' '),
      subtitle: categorie === 'accueil' ? 'Accueil' : 'Dentiste',
      media,
    }),
  },
});
