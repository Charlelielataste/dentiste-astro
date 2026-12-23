import { defineField, defineType, type FieldDefinition } from 'sanity';
import { BANNER_ICONS, NOTICE_BUTTON_PRESETS, NOTICE_ICONS, type NoticeIconName } from '../shared/notices';
import { NoticeInput } from '../components/NoticePreview';

type Parent = { enabled?: boolean; startsOn?: string } | undefined;
const isOff = ({ parent }: { parent?: Parent }) => !parent?.enabled;
/** Required only while the notice is switched on. */
const requiredWhenOn = (message: string) => (value: unknown, { parent }: { parent?: unknown }) =>
  (parent as Parent)?.enabled && !value ? message : true;

/** Fields shared by the banner and the pop-up: only the place and the colour differ. */
const noticeFields = (kind: 'banner' | 'popup'): FieldDefinition[] => [
  defineField({
    name: 'enabled',
    title: kind === 'banner' ? 'Afficher le bandeau' : 'Afficher la pop-up',
    description:
      kind === 'banner'
        ? 'En haut de toutes les pages. Le visiteur ne peut pas le fermer : désactivez-le une fois l’information passée. Pour une fermeture du cabinet, utilisez plutôt l’onglet « Fermeture exceptionnelle » : son bandeau est créé automatiquement.'
        : 'Sur la page d’accueil. Attention : à utiliser pour un message important. Un visiteur qui la ferme ne la revoit que si son contenu change.',
    type: 'boolean',
    initialValue: false,
  }),
  defineField({
    name: 'icon',
    title: 'Icône',
    type: 'string',
    hidden: isOff,
    options: {
      list: (kind === 'banner' ? BANNER_ICONS : (Object.keys(NOTICE_ICONS) as NoticeIconName[])).map((value) => ({ title: NOTICE_ICONS[value].title, value })),
    },
    initialValue: kind === 'banner' ? 'clock' : 'info',
  }),
  defineField({
    name: 'title',
    title: 'Titre',
    type: 'string',
    hidden: isOff,
    validation: (rule) => rule.max(80).custom(requiredWhenOn('Indiquez un titre.')),
  }),
  defineField({
    name: 'message',
    title: 'Message',
    description: kind === 'banner' ? 'Une phrase courte.' : 'Une ligne vide sépare deux paragraphes.',
    type: 'text',
    rows: kind === 'banner' ? 2 : 5,
    hidden: isOff,
    validation: (rule) => [
      rule.custom(requiredWhenOn('Indiquez un message.')),
      ...(kind === 'banner'
        ? [rule.max(160).warning('Message long pour un bandeau : il prendra plusieurs lignes sur mobile.')]
        : []),
    ],
  }),
  defineField({
    name: 'button',
    title: 'Bouton',
    description: kind === 'popup' ? 'Facultatif. Sans bouton, la pop-up propose seulement « J’ai compris ».' : 'Facultatif.',
    type: 'object',
    hidden: isOff,
    fields: [
      defineField({
        name: 'action',
        title: 'Destination',
        type: 'string',
        options: {
          list: [
            { title: 'Pas de bouton', value: 'none' },
            ...Object.entries(NOTICE_BUTTON_PRESETS).map(([value, { title }]) => ({ title, value })),
            { title: 'Lien personnalisé (page du site ou autre site)', value: 'custom' },
          ],
        },
        initialValue: 'none',
      }),
      defineField({
        name: 'url',
        title: 'Lien',
        description: 'Une page du site (/conseils) ou une adresse complète (https://…). Un autre site s’ouvre dans un nouvel onglet.',
        type: 'url',
        hidden: ({ parent }) => parent?.action !== 'custom',
        validation: (rule) =>
          rule
            .uri({ scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true })
            .custom((value, { parent }) => ((parent as { action?: string })?.action === 'custom' && !value ? 'Indiquez le lien du bouton.' : true)),
      }),
      defineField({
        name: 'label',
        title: 'Texte du bouton',
        description: 'Facultatif pour les destinations toutes prêtes : un texte par défaut est utilisé.',
        type: 'string',
        hidden: ({ parent }) => !parent?.action || parent.action === 'none',
        validation: (rule) =>
          rule
            .max(30)
            .custom((value, { parent }) => ((parent as { action?: string })?.action === 'custom' && !value ? 'Indiquez le texte du bouton.' : true)),
      }),
    ],
  }),
  defineField({
    name: 'startsOn',
    title: 'Afficher à partir du',
    description: 'Vide : dès la publication.',
    type: 'date',
    hidden: isOff,
    options: { dateFormat: 'DD/MM/YYYY' },
  }),
  defineField({
    name: 'endsOn',
    title: 'Afficher jusqu’au (inclus)',
    description: 'Vide : jusqu’à ce qu’elle soit désactivée.',
    type: 'date',
    hidden: isOff,
    options: { dateFormat: 'DD/MM/YYYY' },
    validation: (rule) =>
      rule.custom((value, { parent }) => {
        const start = (parent as Parent)?.startsOn;
        return value && start && value < start ? 'La date de fin est avant la date de début.' : true;
      }),
  }),
];

/** Banner above the header, on every page (copper). */
export const noticeBanner = defineType({
  name: 'noticeBanner',
  title: 'Bandeau',
  type: 'object',
  components: { input: NoticeInput },
  fields: noticeFields('banner'),
});

/** Pop-up on the home page (blue). */
export const noticePopup = defineType({
  name: 'noticePopup',
  title: 'Pop-up',
  type: 'object',
  components: { input: NoticeInput },
  fields: noticeFields('popup'),
});
