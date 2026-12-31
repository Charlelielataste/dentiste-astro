/**
 * Notice settings shared by the Studio (select lists, live preview) and the site (rendering).
 * Kept in the studio folder: the site can import from it, the Studio cannot import from outside its own folder.
 */

const S = 'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';

/** Pictograms of the notices: inner markup of a 24×24 SVG drawn with currentColor. */
export const NOTICE_ICONS = {
  info: {
    title: 'Information',
    markup: `<circle cx="12" cy="12" r="8.5" ${S}/><path d="M12 11v5.5" ${S} stroke-width="1.9"/><circle cx="12" cy="7.75" r="1.15" fill="currentColor"/>`,
  },
  clock: {
    title: 'Horloge · horaires',
    markup: `<circle cx="12" cy="12" r="8.5" ${S}/><path d="M12 7.5V12l3 2" ${S}/>`,
  },
  calendar: {
    title: 'Calendrier · dates, fermetures',
    markup: `<rect x="3.5" y="5" width="17" height="15.5" rx="3" ${S}/><path d="M3.5 10h17M8 3v4M16 3v4" ${S}/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" ${S} stroke-width="2.4"/>`,
  },
  warning: {
    title: 'Avertissement · important, sécurité',
    markup: `<path d="M10.3 4.3 2.9 17.1a2 2 0 0 0 1.7 3h14.8a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z" ${S}/><path d="M12 9.5v4" ${S} stroke-width="1.9"/><circle cx="12" cy="16.9" r="1.1" fill="currentColor"/>`,
  },
  practitioner: {
    title: 'Praticien · absence, arrivée',
    markup: `<circle cx="12" cy="8.5" r="3.75" ${S}/><path d="M4.75 20.25a7.25 7.25 0 0 1 14.5 0" ${S}/>`,
  },
  phone: {
    title: 'Téléphone · numéro, standard, rendez-vous',
    markup: `<path d="M6 3.5h3.5l1.8 4.6-2.3 1.4a11.5 11.5 0 0 0 5.5 5.5l1.4-2.3 4.6 1.8V18a2.5 2.5 0 0 1-2.5 2.5A15.5 15.5 0 0 1 3.5 6 2.5 2.5 0 0 1 6 3.5Z" ${S}/>`,
  },
  access: {
    title: 'Accès · travaux, parking, ascenseur',
    markup: `<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" ${S}/><circle cx="12" cy="10" r="2.4" ${S}/>`,
  },
  news: {
    title: 'Nouveauté · service, équipement',
    markup: `<path d="M4 10v4a1 1 0 0 0 1 1h2l8 4V5L7 9H5a1 1 0 0 0-1 1Z" ${S}/><path d="M18.5 9a4 4 0 0 1 0 6" ${S}/>`,
  },
} as const;

export type NoticeIconName = keyof typeof NOTICE_ICONS;

/** Icons offered for the hand-written banner: the calendar belongs to the closure banner, generated from its own tab. */
export const BANNER_ICONS = (Object.keys(NOTICE_ICONS) as NoticeIconName[]).filter((name) => name !== 'calendar');

/** Ready-made buttons: the practice picks a target instead of typing tel: or /#urgences. */
export const NOTICE_BUTTON_PRESETS = {
  phone: { title: 'Appeler le cabinet', label: 'Appeler le cabinet' },
  emergencies: { title: 'Section Urgences du site', label: 'Dentiste de garde' },
  contact: { title: 'Section Contact du site', label: 'Nous contacter' },
} as const;

export type NoticeButtonAction = 'none' | keyof typeof NOTICE_BUTTON_PRESETS | 'custom';

/** Closures announced by an automatic banner this many days before by default. */
export const CLOSURE_NOTICE_DAYS_BEFORE = 7;
