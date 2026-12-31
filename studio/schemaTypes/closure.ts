import { defineField, defineType } from 'sanity';
import { CLOSURE_NOTICE_DAYS_BEFORE } from '../shared/notices';

type Parent = { startsOn?: string } | undefined;

/** Day or period when the practice is closed, on top of the public holidays (already handled by the site). */
export const closure = defineType({
  name: 'closure',
  title: 'Fermeture exceptionnelle',
  type: 'object',
  fields: [
    defineField({
      name: 'startsOn',
      title: 'Premier jour de fermeture',
      description: 'Vide : pas de fermeture prévue.',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
    }),
    defineField({
      name: 'endsOn',
      title: 'Dernier jour de fermeture (inclus)',
      description: 'Vide : un seul jour.',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (rule) =>
        rule.custom((value, { parent }) => {
          const start = (parent as Parent)?.startsOn;
          return value && start && value < start ? 'Le dernier jour est avant le premier.' : true;
        }),
    }),
    defineField({
      name: 'reason',
      title: 'Motif',
      description: 'Facultatif, sert de titre au bandeau. Exemples : Pont de Noël, Formation de l’équipe. Par défaut : « Fermeture exceptionnelle ».',
      type: 'string',
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: 'announce',
      title: 'Annoncer par un bandeau',
      description: `Un bandeau est affiché automatiquement ${CLOSURE_NOTICE_DAYS_BEFORE} jours avant la fermeture et jusqu’à sa fin, avec un bouton vers le dentiste de garde. Si le bandeau de l’onglet « Bandeau » est affiché au même moment, c’est lui qui passe.`,
      type: 'boolean',
      initialValue: true,
    }),
  ],
});
