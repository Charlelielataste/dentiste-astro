import { defineField, defineType } from 'sanity';

/** General site settings. Single document (singleton), see sanity.config.ts. */
export const configuration = defineType({
  name: 'configuration',
  title: 'Configuration',
  type: 'document',
  groups: [
    { name: 'general', title: 'Général', default: true },
    { name: 'banner', title: 'Bandeau' },
    { name: 'popup', title: 'Pop-up' },
    { name: 'closure', title: 'Fermeture exceptionnelle' },
  ],
  fields: [
    defineField({
      name: 'officePhoto',
      title: 'Photo du cabinet',
      description: "Affichée en haut de la page d'accueil, au format carré (cliquer sur ✎ pour choisir le point focal).",
      type: 'image',
      group: 'general',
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
    defineField({
      name: 'glassTeamCards',
      title: "Cartes de l'équipe en verre",
      description:
        "Activé : cartes en verre sombre avec un reflet au survol, comme les spécialités. Désactivé : cartes blanches. Ne concerne que la section Équipe de l'accueil.",
      type: 'boolean',
      group: 'general',
      initialValue: false,
    }),
    defineField({ name: 'banner', title: 'Bandeau', type: 'noticeBanner', group: 'banner' }),
    defineField({ name: 'popup', title: 'Pop-up', type: 'noticePopup', group: 'popup' }),
    defineField({
      name: 'closure',
      title: 'Fermeture exceptionnelle',
      description:
        'En plus des jours fériés (déjà pris en compte). Le statut « Ouvert / Fermé » de la section Contact en tient compte. Videz les dates une fois la fermeture passée, ou remplacez-les par la suivante.',
      type: 'closure',
      group: 'closure',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Configuration' }),
  },
});
