import { defineField, defineType } from 'sanity';

/** Réglages généraux du site. Document unique (singleton), voir sanity.config.ts. */
export const configuration = defineType({
  name: 'configuration',
  title: 'Configuration',
  type: 'document',
  fields: [
    defineField({
      name: 'photoCabinet',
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
