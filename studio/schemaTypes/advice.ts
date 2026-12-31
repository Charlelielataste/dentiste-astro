import { defineField, defineType } from 'sanity';

/** Same values as adviceCategories in src/data/content.ts (titles and intros of each category live there). */
const CATEGORIES = [
  { title: 'Post-opératoire', value: 'postOperative' },
  { title: 'Hygiène', value: 'hygiene' },
];

const today = () => new Date().toISOString().slice(0, 10);

export const advice = defineType({
  name: 'advice',
  title: 'Conseil',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse de la page',
      description: 'Générée depuis le titre : /conseils/…',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      options: { list: CATEGORIES, layout: 'radio', direction: 'horizontal' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Date de publication',
      description: 'Les conseils sont affichés du plus récent au plus ancien.',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      initialValue: today,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Introduction',
      description: "Affichée sur les cartes et en tête de l'article.",
      type: 'text',
      rows: 3,
      validation: (rule) => [rule.required(), rule.max(220).warning('Au-delà de 220 caractères, la carte devient chargée.')],
    }),
    defineField({
      name: 'body',
      title: 'Article',
      type: 'articleText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'videoUrl',
      title: 'Vidéo (facultatif)',
      description: 'Lien YouTube, Vimeo ou Dailymotion. Sans lien, le lecteur est masqué.',
      type: 'url',
      validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'pdf',
      title: 'Fiche PDF (facultatif)',
      description: 'Version imprimable. Sans fichier, le bouton de téléchargement est masqué.',
      type: 'file',
      options: { accept: 'application/pdf' },
    }),
  ],
  orderings: [
    { title: 'Date de publication (récent)', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', category: 'category', date: 'publishedAt' },
    prepare: ({ title, category, date }) => ({
      title,
      subtitle: [CATEGORIES.find((c) => c.value === category)?.title, date?.split('-').reverse().join('/')]
        .filter(Boolean)
        .join(' · '),
    }),
  },
});
