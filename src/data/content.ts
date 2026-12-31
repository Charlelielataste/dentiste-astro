/**
 * Placeholder content for the mockup.
 * This data will be replaced by Sanity: see src/lib/content.ts (the only file to change).
 * Texts marked "provisoire" must be approved / rewritten by the practice.
 */
import type { RichText } from '../lib/richText';

export type GlassKind = 'tooth' | 'incisor' | 'implant' | 'gum' | 'sparkle' | 'aligner' | 'kid';

export interface Entry {
  slug: string;
  title: string;
  kind: GlassKind;
  short: string;
  /** Long description: rich text from Sanity, or plain text (paragraphs separated by a blank line). */
  intro: RichText;
  faq?: { q: string; a: string }[];
  /** Landscape photo uploaded to Sanity (replaces the `kind` visual). */
  image?: { src: string; alt: string } | null;
  /** Technologies: blue card on the home page (white by default). */
  highlighted?: boolean;
  /** Technologies: external page behind the "En savoir plus" button, opened in a new tab. */
  learnMoreUrl?: string | null;
  /** Specialties: icon uploaded to Sanity (replaces the `kind` visual). */
  icon?: { src: string; alt: string } | null;
  /** Specialties: treatments offered, listed on the home page and on the specialty page. */
  treatments?: Treatment[];
  /** Specialties: before / after photos, shown side by side above the long description. */
  beforeAfter?: { before: { src: string; alt: string } | null; after: { src: string; alt: string } | null } | null;
}

export const settings = {
  name: 'Cabinet Dentaire du Redon',
  tagline: 'Cabinet dentaire à Marseille',
  phone: '04 00 00 00 00',
  phoneHref: 'tel:+33400000000',
  locationUrl: '/#contact',
  address: { street: '48 boulevard Baille', zip: '13005', city: 'Marseille' },
  /** Map marker position (source: OpenStreetMap). */
  coordinates: { lat: 43.28698, lng: 5.388239 },
  hours: [
    { days: 'Lundi – vendredi', weekdays: [1, 2, 3, 4, 5], opens: '9:30', closes: '19:00' },
    { days: 'Samedi', weekdays: [6], opens: '9:30', closes: '13:00' },
  ],
  transport: [
    { mode: 'metro', label: 'Métro', line: '1', stop: 'Station Baille' },
    { mode: 'bus', label: 'Bus', line: '54', stop: 'Arrêt Baille Lodi' },
    { mode: 'tram', label: 'Tram', line: 'T3', stop: 'Arrêt Baille' },
  ],
  access: [
    { type: 'groundFloor', label: 'Rez-de-chaussée' },
    { type: 'wheelchair', label: 'Accès handicapé' },
    { type: 'parking', label: 'Parking gratuit' },
  ],
  onCallUrl: 'https://ordre-chirurgiens-dentistes-13.com/gardes-dentistes/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=48+boulevard+Baille+13005+Marseille',
};

import type { NoticeIconName } from '../../studio/shared/notices';

/**
 * Message from the practice to its visitors: the banner above the header (every page, copper)
 * or the pop-up (home page, blue). One of each at most.
 */
export interface Notice {
  icon: NoticeIconName;
  title: string;
  /** Plain text, paragraphs separated by a blank line. */
  message: string;
  /** Optional button. Without it the pop-up only offers "J’ai compris". `external`: opens in a new tab. */
  link?: { label: string; href: string; external?: boolean } | null;
  /** First and last day shown (YYYY-MM-DD, Paris time, both included). Empty = no limit. */
  startsOn?: string | null;
  endsOn?: string | null;
}

/** Day or period when the practice is closed, on top of the public holidays (YYYY-MM-DD, both included). */
export interface Closure {
  startsOn: string;
  /** Empty = one day. */
  endsOn?: string | null;
  /** Title of the automatic banner; "Fermeture exceptionnelle" when empty. */
  reason?: string | null;
  /** Announced by an automatic banner a few days before. */
  announce: boolean;
}

/** Details for the legal pages. null = still missing, shown as a visible reminder on the page. */
export const legal = {
  companyName: null as string | null,
  legalForm: null as string | null,
  registeredOffice: null as string | null,
  siret: null as string | null,
  registration: null as string | null,
  vatNumber: null as string | null,
  email: null as string | null,
  publicationDirector: null as string | null,
  titleCountry: null as string | null,
  orderCouncil: null as string | null,
  /** RPPS number by member slug. */
  rppsNumbers: {} as Record<string, string>,
  host: null as string | null,
  logRetention: null as string | null,
  privacyContact: null as string | null,
  updatedOn: null as string | null,
};

export type Category = 'dentist' | 'frontDesk';

export interface Member {
  slug: string;
  category: Category;
  firstName: string;
  lastName: string;
  /** URL of an already resized image (Sanity); null = no photo yet. */
  photo: { src: string; alt: string } | null;
  specialties: string[];
  /** Rich text from Sanity, or plain text (paragraphs separated by a blank line). */
  description: RichText;
}

/** Fallback data, used until Sanity is configured (see src/lib/content.ts). */
const createMember = (category: Category, firstName: string, lastName: string, specialties: string[]): Member => ({
  slug: `${firstName} ${lastName}`
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, ''),
  category,
  firstName,
  lastName,
  photo: null,
  specialties,
  description: '',
});

export const members: Member[] = [
  createMember('dentist', 'Antoine', 'Morel', ['Implantologie', 'Aligneurs']),
  createMember('dentist', 'Camille', 'Rouvier', ['Chirurgien-dentiste', 'Orthodontie']),
  createMember('dentist', 'Nicolas', 'Barthe', ['Chirurgien-dentiste']),
  createMember('dentist', 'Léa', 'Fontaine', ['Chirurgien-dentiste']),
  createMember('dentist', 'Hugo', 'Castel', ['Chirurgien-dentiste']),
  createMember('dentist', 'Inès', 'Delorme', ['Chirurgien-dentiste']),
  createMember('dentist', 'Maxime', 'Arnaud', ['Chirurgien-dentiste']),
  createMember('frontDesk', 'Claire', '', ['Coordinatrice']),
  createMember('frontDesk', 'Manon', '', ['Secrétaire']),
  createMember('frontDesk', 'Yasmine', '', ['Assistante dentaire qualifiée']),
  createMember('frontDesk', 'Laura', '', ['Assistante dentaire qualifiée']),
  createMember('frontDesk', 'Chloé', '', ['Assistante dentaire qualifiée']),
  createMember('frontDesk', 'Sarah', '', ['Assistante dentaire qualifiée']),
  createMember('frontDesk', 'Nadia', '', ['Assistante dentaire']),
  createMember('frontDesk', 'Lucie', '', ['Assistante dentaire en formation']),
];

export const specialties: Entry[] = [
  {
    slug: 'omnipratique',
    title: 'Omnipratique',
    kind: 'tooth',
    short: 'Soins courants, prévention et suivi global de votre santé bucco-dentaire.',
    intro:
      "L'omnipratique couvre l'ensemble des soins du quotidien. C'est le point de départ de votre suivi : bilan, prévention, soins, et orientation vers un spécialiste si nécessaire.",
    faq: [
      {
        q: 'À quelle fréquence consulter ?',
        a: 'En général une fois par an, parfois plus souvent selon votre situation. Votre praticien vous indique le rythme adapté.',
      },
    ],
  },
  {
    slug: 'implantologie',
    title: 'Implantologie',
    kind: 'implant',
    short: 'Remplacer une ou plusieurs dents avec un bilan complet et une planification précise.',
    intro:
      "L'implantologie permet de remplacer des dents absentes grâce à des racines artificielles posées dans l'os. Chaque projet démarre par un bilan complet et une planification sur mesure. Les implants sont fabriqués en France et leur traçabilité est fournie au patient.",
    faq: [
      {
        q: 'La pose est-elle douloureuse ?',
        a: "Elle se fait sous anesthésie locale. Votre praticien vous explique le déroulé et les suites à prévoir lors de la consultation.",
      },
      {
        q: "Et si l'os est insuffisant ?",
        a: "Selon le volume osseux, une préparation (greffe) peut être nécessaire. C'est évalué lors du bilan.",
      },
    ],
  },
  {
    slug: 'parodontologie',
    title: 'Parodontologie',
    kind: 'gum',
    short: 'Gencives et tissus de soutien : saignements, déchaussement, suivi régulier.',
    intro:
      "La parodontologie s'intéresse aux gencives et à l'os qui soutiennent vos dents. Une consultation est recommandée en cas de saignements, de douleurs ou de déchaussement.",
    faq: [
      {
        q: 'Mes gencives saignent, est-ce grave ?',
        a: "Un saignement répété mérite toujours un avis. Un examen permet de faire le point et de proposer une prise en charge.",
      },
    ],
  },
  {
    slug: 'esthetique',
    title: 'Esthétique',
    kind: 'sparkle',
    short: 'Harmoniser l\'apparence de votre sourire, avec discrétion.',
    intro:
      "L'esthétique dentaire vise un sourire naturel et harmonieux : facettes, blanchiment, restaurations discrètes. Chaque projet est défini avec vous, après examen.",
    faq: [
      {
        q: 'Les résultats sont-ils garantis ?',
        a: "Chaque situation est différente : votre praticien vous présente ce qui est réaliste lors de la consultation.",
      },
    ],
  },
  {
    slug: 'orthodontie',
    title: 'Orthodontie',
    kind: 'aligner',
    short: 'Aligner les dents, pour les enfants comme pour les adultes.',
    intro:
      "L'orthodontie consiste à déplacer les dents pour retrouver un alignement harmonieux et améliorer les fonctions orales. Le traitement varie selon l'âge du patient.",
    faq: [
      {
        q: "Y a-t-il un âge pour commencer ?",
        a: "Le traitement varie selon l'âge. Un premier avis permet de déterminer le bon moment.",
      },
    ],
  },
  {
    slug: 'soins-dentaires-enfants',
    title: 'Pédodontie',
    kind: 'kid',
    short: 'Des soins adaptés aux enfants, dans un cadre rassurant.',
    intro:
      "La pédodontie accompagne les plus jeunes avec une approche douce et pédagogique, pour que les soins se passent dans de bonnes conditions et que la visite chez le dentiste reste un bon souvenir.",
    faq: [
      {
        q: 'À quel âge la première visite ?',
        a: "Votre praticien vous conseillera selon l'âge et la situation de votre enfant.",
      },
    ],
  },
];

export const technologies: Entry[] = [
  {
    slug: 'radio-panoramique-3d',
    title: 'Radio panoramique 3D',
    kind: 'tooth',
    short: 'Une imagerie précise pour poser un diagnostic et planifier les soins.',
    intro: "La radio panoramique 3D offre une vision détaillée de la mâchoire et des dents. Elle aide au diagnostic et à la planification, notamment en implantologie.",
  },
  {
    slug: 'scanner-3d',
    title: 'Bloc opératoire',
    kind: 'implant',
    short: 'Un espace dédié aux actes chirurgicaux.',
    intro: "Le cabinet dispose d'un bloc opératoire pour réaliser les actes chirurgicaux dans de bonnes conditions d'hygiène et de confort.",
  },
  {
    slug: 'empreinte-optique',
    title: 'Empreinte optique',
    kind: 'incisor',
    short: 'Une empreinte numérique, sans pâte.',
    intro: "L'empreinte optique remplace l'empreinte classique par une prise de mesure numérique, plus confortable pour le patient.",
  },
  {
    slug: 'meopa',
    title: 'MEOPA',
    kind: 'kid',
    short: 'Pour aider à se détendre pendant certains soins.',
    intro: "Le MEOPA est un mélange gazeux qui aide les patients à se détendre pendant certains soins. Votre praticien vous indique s'il est adapté.",
  },
  {
    slug: 'sterilisation',
    title: 'Stérilisation',
    kind: 'sparkle',
    short: 'Un protocole rigoureux pour chaque instrument.',
    intro: "La stérilisation des instruments suit un protocole rigoureux pour garantir la sécurité de chaque patient.",
  },
];

export type AdviceCategory = 'postOperative' | 'hygiene';

/** Advice categories, in display order. */
export const adviceCategories: { id: AdviceCategory; title: string; badge: string; intro: string }[] = [
  {
    id: 'postOperative',
    title: 'Conseils post-opératoires',
    badge: 'Post-opératoire',
    intro: 'Les bons gestes après une intervention, pour récupérer dans de bonnes conditions.',
  },
  {
    id: 'hygiene',
    title: "Motivation à l'hygiène",
    badge: 'Hygiène',
    intro: 'Des habitudes simples à adopter au quotidien, pour les petits et les grands.',
  },
];

export interface AdviceArticle {
  slug: string;
  title: string;
  category: AdviceCategory;
  /** ISO date (YYYY-MM-DD): articles are sorted from newest to oldest. */
  publishedAt: string;
  /** Shown on the cards and as the introduction of the page. */
  excerpt: string;
  /** Rich text as HTML (Sanity: Portable Text converted in src/lib/content.ts). */
  body: string;
  /** Link to a hosted video (YouTube, Vimeo, Dailymotion or a direct file). null = no player. */
  videoUrl: string | null;
  /** Printable version. null = no download button. */
  pdfUrl: string | null;
}

/** Mock articles: texts, videos and PDF are "provisoire", to be replaced by the practice. */
export const advice: AdviceArticle[] = [
  {
    slug: 'apres-une-intervention-chirurgicale',
    title: 'Après une intervention chirurgicale dentaire',
    category: 'postOperative',
    publishedAt: '2026-12-14',
    excerpt: "Les interventions sont souvent suivies d'une gêne passagère. Des règles simples permettent de gérer au mieux les suites.",
    body: `
      <p>Une gêne, un léger gonflement ou un petit saignement peuvent apparaître après une intervention. Ces suites sont généralement passagères. Les consignes remises par votre praticien restent prioritaires sur cette fiche.</p>
      <h2>Les premières heures</h2>
      <ul>
        <li>Gardez la compresse en place le temps indiqué par votre praticien.</li>
        <li>Reposez-vous et évitez les efforts physiques.</li>
        <li>Attendez la fin de l'anesthésie avant de manger, pour ne pas vous mordre.</li>
      </ul>
      <h2>Les jours suivants</h2>
      <p>Privilégiez une alimentation <strong>molle, tiède ou froide</strong>. Évitez le tabac et l'alcool, qui gênent la cicatrisation. Prenez uniquement les médicaments prescrits, en respectant l'ordonnance.</p>
      <h2>Quand nous appeler ?</h2>
      <blockquote><p>Contactez le cabinet si la douleur augmente, si le saignement persiste ou si vous avez de la fièvre.</p></blockquote>
    `,
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    pdfUrl: '/conseils/fiche-exemple.pdf',
  },
  {
    slug: 'bien-se-brosser-les-dents',
    title: 'Bien se brosser les dents',
    category: 'hygiene',
    publishedAt: '2026-12-07',
    excerpt: 'Deux minutes, deux fois par jour : les gestes essentiels pour un brossage efficace et sans agresser les gencives.',
    body: `
      <p>Le brossage est le premier geste de prévention. Bien réalisé, il élimine la plaque dentaire et protège les dents comme les gencives.</p>
      <h2>La bonne méthode</h2>
      <ol>
        <li>Choisissez une brosse à poils souples et un dentifrice fluoré.</li>
        <li>Inclinez la brosse vers la gencive, sans appuyer.</li>
        <li>Brossez toutes les faces : extérieures, intérieures et dessus des dents.</li>
        <li>Prenez votre temps : environ deux minutes, matin et soir.</li>
      </ol>
      <h2>Manuelle ou électrique ?</h2>
      <p>Les deux conviennent si la technique est bonne. Votre praticien peut vous aider à choisir et vous <strong>montrer le geste</strong> lors d'une consultation.</p>
    `,
    videoUrl: 'https://vimeo.com/76979871',
    pdfUrl: '/conseils/fiche-exemple.pdf',
  },
  {
    slug: 'les-dents-de-sagesse',
    title: 'Les dents de sagesse',
    category: 'postOperative',
    publishedAt: '2026-11-26',
    excerpt: "Normalement au nombre de 4, elles apparaissent entre 18 et 25 ans. Il est possible d'en avoir moins, ou pas du tout.",
    body: `
      <p>Les dents de sagesse ne sont pas retirées systématiquement. La décision se prend avec votre praticien, après un examen et une radiographie.</p>
      <h2>Après l'extraction</h2>
      <ul>
        <li>Un gonflement des joues est fréquent les premiers jours.</li>
        <li>Ouvrir la bouche peut être momentanément plus difficile.</li>
        <li>Reprenez une alimentation normale progressivement.</li>
      </ul>
      <h2>Garder une bonne hygiène</h2>
      <p>Continuez à brosser les autres dents avec douceur, en évitant la zone opérée, selon les indications de votre praticien.</p>
    `,
    videoUrl: null,
    pdfUrl: '/conseils/fiche-exemple.pdf',
  },
  {
    slug: 'nettoyer-entre-les-dents',
    title: 'Nettoyer entre les dents',
    category: 'hygiene',
    publishedAt: '2026-11-12',
    excerpt: "Fil dentaire ou brossettes : le nettoyage interdentaire complète le brossage là où la brosse n'accède pas.",
    body: `
      <p>La brosse à dents ne nettoie pas correctement les espaces entre les dents. Un passage quotidien, de préférence le soir, complète le brossage.</p>
      <h2>Fil ou brossettes ?</h2>
      <p>Le <strong>fil dentaire</strong> convient aux espaces serrés, les <strong>brossettes</strong> aux espaces plus larges. Votre praticien vous indique la taille adaptée.</p>
      <h2>Et si les gencives saignent ?</h2>
      <p>Un léger saignement peut survenir au début. S'il persiste, parlez-en lors d'une consultation.</p>
    `,
    videoUrl: null,
    pdfUrl: '/conseils/fiche-exemple.pdf',
  },
  {
    slug: 'les-greffes-osseuses-pre-implantaires',
    title: 'Les greffes osseuses pré-implantaires',
    category: 'postOperative',
    publishedAt: '2026-10-22',
    excerpt: 'Les implants doivent être posés dans un volume osseux suffisant pour garantir un bon ancrage de la prothèse.',
    body: `
      <p>Lorsque le volume osseux est insuffisant, une greffe peut être proposée avant la pose d'un implant. Le bilan permet de déterminer si elle est nécessaire.</p>
      <h2>Après la greffe</h2>
      <ul>
        <li>Évitez toute pression sur la zone opérée.</li>
        <li>Ne fumez pas pendant la cicatrisation.</li>
        <li>Respectez les rendez-vous de contrôle.</li>
      </ul>
      <p>La cicatrisation osseuse demande plusieurs mois. Votre praticien fixe avec vous le calendrier des étapes suivantes.</p>
    `,
    videoUrl: null,
    pdfUrl: '/conseils/fiche-exemple.pdf',
  },
  {
    slug: 'motiver-les-enfants-au-brossage',
    title: 'Motiver les enfants au brossage',
    category: 'hygiene',
    publishedAt: '2026-10-05',
    excerpt: 'Routine, jeu et exemple des parents : quelques idées pour faire du brossage un moment agréable.',
    body: `
      <p>Les bonnes habitudes se prennent tôt. L'objectif est d'installer une routine régulière, sans en faire une contrainte.</p>
      <h2>Quelques idées</h2>
      <ul>
        <li>Brossez-vous les dents ensemble, matin et soir.</li>
        <li>Utilisez une chanson ou un sablier de deux minutes.</li>
        <li>Laissez votre enfant choisir sa brosse à dents.</li>
      </ul>
      <h2>Accompagner le geste</h2>
      <p>Un jeune enfant a besoin d'un adulte pour terminer le brossage. Demandez à votre praticien le dentifrice adapté à son âge.</p>
    `,
    videoUrl: null,
    pdfUrl: '/conseils/fiche-exemple.pdf',
  },
];

/** Treatment offered within a specialty (no page of its own). */
export interface Treatment {
  name: string;
  /** One or two sentences, shown when the treatment is clicked on the home page and on the specialty page. */
  description: string;
}

/** Treatments per specialty slug, as [name, description]. */
const treatmentsBySpecialty: Record<string, [string, string][]> = {
  omnipratique: [
    ['Consultation et bilan bucco-dentaire', "Un examen complet de vos dents et gencives pour faire le point et prévoir les soins utiles."],
    ['Détartrage et polissage', 'Le tartre est retiré en douceur puis les dents sont polies, pour des gencives saines.'],
    ['Soin de carie (composite)', 'La carie est nettoyée puis la dent est reconstituée avec une résine de la couleur de vos dents.'],
    ['Dévitalisation', "Le nerf infecté est retiré et les canaux sont obturés pour conserver la dent sans douleur."],
    ['Inlay et onlay', 'Une pièce sur mesure, en céramique ou en composite, reconstitue une dent très abîmée.'],
    ['Couronne céramique', 'Une coiffe en céramique recouvre et protège une dent fragilisée, avec un rendu naturel.'],
    ['Bridge', "Un pont fixé sur les dents voisines remplace une dent manquante."],
    ['Prothèse amovible', 'Un appareil que vous retirez vous-même remplace plusieurs dents manquantes.'],
    ['Extraction simple', "Quand une dent ne peut plus être conservée, elle est retirée sous anesthésie locale."],
    ['Radiographie panoramique', "Un cliché de toute la bouche, pris au cabinet, pour un diagnostic précis."],
    ['Traitement de la sensibilité', 'Vernis et conseils adaptés pour calmer les dents sensibles au chaud ou au froid.'],
    ['Gouttière de bruxisme', 'Une gouttière sur mesure portée la nuit protège vos dents du grincement.'],
    ['Urgence dentaire', "Une douleur ou un choc ? Nous vous recevons au plus vite pour vous soulager."],
  ],
  implantologie: [
    ['Implant unitaire', "Une racine en titane posée dans l'os, surmontée d'une couronne, remplace une dent."],
    ['Bridge sur implants', 'Plusieurs dents remplacées par un bridge fixé sur deux implants ou plus.'],
    ['Prothèse complète sur implants', "Une arcade complète, fixe ou clipsée, tenue par quelques implants."],
    ['Greffe osseuse', "Quand l'os manque, il est reconstruit pour pouvoir poser un implant."],
    ['Comblement de sinus', "L'os sous le sinus est épaissi pour placer un implant au maxillaire."],
    ['Extraction des dents de sagesse', 'Les dents de sagesse gênantes sont retirées, sous anesthésie locale.'],
  ],
  parodontologie: [
    ['Bilan parodontal', "Un examen détaillé des gencives et de l'os qui soutient vos dents."],
    ['Surfaçage radiculaire', 'Un nettoyage en profondeur sous la gencive pour stopper la parodontite.'],
    ['Greffe de gencive', 'Un petit greffon recouvre une racine découverte et protège la dent.'],
    ['Traitement de la mauvaise haleine', "La cause est recherchée puis traitée, avec des conseils d'hygiène adaptés."],
    ['Maintenance parodontale', 'Des séances régulières pour garder des gencives stables dans le temps.'],
  ],
  esthetique: [
    ['Blanchiment au fauteuil', 'Un éclaircissement réalisé au cabinet, en une séance, sous contrôle.'],
    ['Blanchiment à domicile', 'Des gouttières sur mesure et un gel doux, à porter chez vous quelques jours.'],
    ['Facettes en céramique', 'De fines pellicules de céramique collées sur les dents pour corriger forme et teinte.'],
    ['Facettes en composite', 'Une alternative plus rapide, modelée directement sur la dent en une séance.'],
    ['Étude esthétique du sourire', 'Photos et simulation pour définir ensemble le sourire que vous souhaitez.'],
  ],
  orthodontie: [
    ['Aligneurs transparents', 'Des gouttières quasi invisibles, changées régulièrement, alignent les dents.'],
    ['Bagues céramique', 'Un appareil fixe aux attaches couleur dent, plus discret que le métal.'],
    ['Orthodontie linguale', "Les attaches sont collées à l'intérieur des dents : l'appareil ne se voit pas."],
    ["Orthodontie de l'adulte", "Il n'est jamais trop tard : un traitement adapté à votre âge et à votre rythme."],
    ['Contention', "Un fil discret ou une gouttière garde les dents en place après le traitement."],
  ],
  'soins-dentaires-enfants': [
    ['Première visite', "Un premier rendez-vous tout en douceur pour découvrir le cabinet sans appréhension."],
    ['Soin des dents de lait', 'Les caries des dents de lait sont soignées pour préserver les dents définitives.'],
    ['Scellement des sillons', 'Une résine protège les creux des molaires contre les caries.'],
    ['Application de fluor', "Un vernis fluoré renforce l'émail et prévient les caries."],
    ['Orthodontie précoce', 'Un appareil simple, dès le plus jeune âge, guide la croissance des mâchoires.'],
    ['Sédation au MEOPA', "Un gaz relaxant aide les enfants anxieux à recevoir leurs soins sereinement."],
  ],
};

for (const specialty of specialties) {
  specialty.treatments = (treatmentsBySpecialty[specialty.slug] ?? []).map(([name, description]) => ({ name, description }));
}
