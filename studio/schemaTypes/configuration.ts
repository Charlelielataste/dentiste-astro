import { defineField, defineType } from 'sanity';

/** General site settings. Single document (singleton), see sanity.config.ts. */
export const configuration = defineType({
  name: 'configuration',
  title: 'Configuration',
  type: 'document',
  fields: [
    defineField({
      name: 'officePhoto',
      title: 'Photo du cabinet',
      description: "Affichée en haut de la page d'accueil, au format carré (cliquer sur ✎ pour choisir le point focal).",
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          description: 'Décrit la photo pour les lecteurs d’écran et le référencement.',
          type: 'string',
          initialValue: 'Le Cabinet Dentaire du Redon',
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Configuration' }),
  },
});
