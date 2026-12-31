/**
 * Seed content for the dental practice (provisional texts, to be reviewed by the practice).
 * Photos come from Pexels (free licence): `photo` is the Pexels photo id.
 */
import { H2, H3, OL, P, QUOTE, rich, UL, type Rich } from './blocks';
import type { SeedBeforeAfter } from './beforeAfter';

export interface SeedMember {
  slug: string;
  category: 'dentist' | 'frontDesk';
  firstName: string;
  lastName: string;
  specialties: string[];
  photo: number;
  alt: string;
  description: Rich;
}

export interface SeedTechnology {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: Rich;
  photo: number;
  alt: string;
  highlighted: boolean;
  /** "En savoir plus" button (manufacturer page). */
  learnMoreUrl?: string;
}

export interface SeedSpecialty {
  slug: string;
  name: string;
  /** File name in seed/icons/: 3D render on a transparent background, 512 px square. */
  icon: string;
  iconAlt: string;
  shortDescription: string;
  longDescription: Rich;
  faq: { question: string; answer: string }[];
  /** Demo before / after photos (made from one stock photo, see seed/beforeAfter.ts). */
  beforeAfter?: SeedBeforeAfter;
}

export interface SeedAdvice {
  slug: string;
  title: string;
  category: 'postOperative' | 'hygiene';
  publishedAt: string;
  excerpt: string;
  body: Rich;
  videoUrl?: string;
  /** Prints the article as a PDF and attaches it. */
  pdf: boolean;
}

// ─────────────────────────────── Team ───────────────────────────────

/** Office photo of the home page (Configuration), until the practice provides its own. */
export const officePhoto = { photo: 6812453, alt: 'Salle de soins du cabinet, claire et équipée d’un fauteuil dentaire moderne' };

export const members: SeedMember[] = [
  {
    slug: 'antoine-morel',
    category: 'dentist',
    firstName: 'Antoine',
    lastName: 'Morel',
    specialties: ['Implantologie', 'Chirurgie orale'],
    photo: 37458046,
    alt: 'Portrait du Dr Antoine Morel en blouse blanche',
    description: rich(
      P("Diplômé de la faculté d'odontologie de Marseille, le Dr Antoine Morel consacre l'essentiel de son activité à l'**implantologie** et à la chirurgie orale."),
      P('Il planifie chaque implant à partir de la radio 3D et utilise la navigation X-Guide® pour une pose précise et peu invasive.'),
      H3('Formations'),
      UL(["Diplôme universitaire d'implantologie orale", 'Formation continue en greffes osseuses et sinus lift']),
    ),
  },
  {
    slug: 'camille-rouvier',
    category: 'dentist',
    firstName: 'Camille',
    lastName: 'Rouvier',
    specialties: ['Orthodontie', 'Aligneurs'],
    photo: 31043313,
    alt: 'Portrait du Dr Camille Rouvier en tenue de soin',
    description: rich(
      P("Le Dr Camille Rouvier est spécialisée en **orthodontie** de l'enfant et de l'adulte."),
      P('Elle propose des appareils fixes discrets comme des aligneurs transparents, et prend le temps d’expliquer chaque étape du traitement aux patients et à leurs parents.'),
    ),
  },
  {
    slug: 'nicolas-barthe',
    category: 'dentist',
    firstName: 'Nicolas',
    lastName: 'Barthe',
    specialties: ['Omnipratique', 'Esthétique', 'Prothèse'],
    photo: 17792882,
    alt: 'Portrait du Dr Nicolas Barthe, bras croisés, dans le cabinet',
    description: rich(
      P('Omnipraticien, le Dr Nicolas Barthe assure le suivi global de ses patients : bilans, soins, prévention et **prothèses**.'),
      P('Il réalise les couronnes céramiques en une séance grâce au système CEREC®, ainsi que les **facettes** et le blanchiment, toujours à partir d’une simulation validée avec le patient.'),
    ),
  },
  {
    slug: 'lea-fontaine',
    category: 'dentist',
    firstName: 'Léa',
    lastName: 'Fontaine',
    specialties: ['Pédodontie', 'Omnipratique'],
    photo: 5355860,
    alt: 'Portrait du Dr Léa Fontaine en blouse blanche',
    description: rich(
      P('Le Dr Léa Fontaine accueille les plus jeunes avec une approche douce et ludique. Elle accorde une grande place à la **prévention** : apprentissage du brossage, scellement des sillons, conseils alimentaires.'),
      P('Elle soigne aussi les adultes en omnipratique.'),
    ),
  },
  {
    slug: 'hugo-castel',
    category: 'dentist',
    firstName: 'Hugo',
    lastName: 'Castel',
    specialties: ['Parodontologie'],
    photo: 34007064,
    alt: 'Portrait du Dr Hugo Castel assis dans une salle de soins',
    description: rich(
      P('Le Dr Hugo Castel prend en charge les **maladies des gencives** : saignements, inflammations, déchaussement.'),
      P('Il établit un bilan parodontal complet et accompagne chaque patient dans un suivi de maintenance adapté.'),
    ),
  },
  {
    slug: 'claire-martin',
    category: 'frontDesk',
    firstName: 'Claire',
    lastName: 'Martin',
    specialties: ['Coordinatrice'],
    photo: 4269271,
    alt: 'Portrait de Claire, coordinatrice du cabinet',
    description: rich(P('Claire organise les plans de traitement, les devis et les rendez-vous longs. Elle est votre interlocutrice pour toute question administrative.')),
  },
  {
    slug: 'manon-girard',
    category: 'frontDesk',
    firstName: 'Manon',
    lastName: 'Girard',
    specialties: ['Secrétaire médicale'],
    photo: 20596945,
    alt: 'Portrait de Manon, secrétaire médicale',
    description: rich(P('Manon vous accueille au cabinet et au téléphone, et gère les prises de rendez-vous et les urgences du jour.')),
  },
  {
    slug: 'lucie-faure',
    category: 'frontDesk',
    firstName: 'Lucie',
    lastName: 'Faure',
    specialties: ['Secrétaire médicale'],
    photo: 7755676,
    alt: 'Portrait de Lucie, secrétaire médicale',
    description: rich(P('Lucie s’occupe de l’accueil des patients et du lien avec les mutuelles.')),
  },
  {
    slug: 'yasmine-benali',
    category: 'frontDesk',
    firstName: 'Yasmine',
    lastName: 'Benali',
    specialties: ['Assistante dentaire qualifiée'],
    photo: 4269372,
    alt: 'Portrait de Yasmine, assistante dentaire',
    description: rich(P('Yasmine assiste les praticiens au fauteuil et veille à la stérilisation des instruments.')),
  },
  {
    slug: 'laura-chevalier',
    category: 'frontDesk',
    firstName: 'Laura',
    lastName: 'Chevalier',
    specialties: ['Assistante dentaire qualifiée'],
    photo: 4687336,
    alt: 'Portrait de Laura, assistante dentaire',
    description: rich(P('Laura assiste les praticiens en chirurgie et en implantologie.')),
  },
];

// ──────────────────────────── Technologies ────────────────────────────

export const technologies: SeedTechnology[] = [
  {
    slug: 'empreinte-optique',
    name: 'Empreinte Optique',
    shortDescription: 'Une caméra intra-orale remplace la pâte à empreinte : vos dents sont filmées et modélisées en 3D en quelques minutes.',
    photo: 6812508,
    alt: 'Praticien montrant le modèle 3D d’une empreinte optique sur un écran',
    highlighted: true,
    longDescription: rich(
      P('L’empreinte optique utilise une petite caméra que le praticien passe le long de vos dents. Les images sont assemblées en temps réel pour créer un **modèle 3D** précis de votre bouche.'),
      H3('Ce que ça change pour vous'),
      UL(['Plus de pâte ni de porte-empreinte : fini le réflexe nauséeux.', 'Un examen rapide, que vous suivez à l’écran.', 'Une précision qui améliore l’ajustement des couronnes, gouttières et aligneurs.']),
      P('Le fichier est envoyé directement au laboratoire ou à l’usineuse du cabinet, sans risque de déformation.'),
    ),
  },
  {
    slug: 'radio-3d',
    name: 'Radio 3D',
    shortDescription: 'Le Cone Beam reconstruit en volume les dents, l’os et les nerfs pour un diagnostic précis et des interventions planifiées.',
    photo: 6501859,
    alt: 'Appareil de radiographie 3D Cone Beam du cabinet',
    highlighted: false,
    longDescription: rich(
      P('La radio 3D, ou **Cone Beam (CBCT)**, est un examen d’imagerie qui reconstruit en trois dimensions les dents, les mâchoires, les sinus et les nerfs.'),
      H3('Quand est-elle utile ?'),
      UL(['Avant la pose d’un implant, pour mesurer le volume d’os disponible.', 'Pour localiser une dent de sagesse incluse.', 'Pour explorer une infection ou une racine difficile à soigner.']),
      P('L’examen dure moins d’une minute, debout, avec une dose de rayons maîtrisée et adaptée à chaque indication.'),
    ),
  },
  {
    slug: 'systeme-cerec-cad-cam',
    name: 'Système CEREC® CAD/CAM',
    shortDescription: 'Conception et usinage des couronnes et inlays en céramique directement au cabinet, souvent en une seule séance.',
    photo: 33748048,
    alt: 'Usineuse dentaire taillant une restauration en céramique',
    highlighted: false,
    learnMoreUrl: 'https://www.dentsplysirona.com/cerec',
    longDescription: rich(
      P('Le système **CEREC®** permet de concevoir et de fabriquer au cabinet des restaurations en céramique : couronnes, inlays, onlays et facettes.'),
      H3('Comment ça se passe ?'),
      OL(['La dent est préparée puis enregistrée par empreinte optique.', 'Le praticien conçoit la restauration à l’écran.', 'L’usineuse taille la pièce dans un bloc de céramique.', 'La restauration est ajustée et collée, le jour même.']),
      P('Moins de rendez-vous, pas de couronne provisoire et un matériau esthétique et durable.'),
    ),
  },
  {
    slug: 'fabrication-prothese',
    name: 'Fabrication Prothèse',
    shortDescription: 'Couronnes, bridges et appareils réalisés sur mesure en flux numérique, avec des laboratoires partenaires en France.',
    photo: 39377366,
    alt: 'Bridge dentaire sur implants fabriqué sur mesure',
    highlighted: false,
    longDescription: rich(
      P('Chaque prothèse est un **dispositif médical sur mesure**, réalisé sur prescription de votre praticien.'),
      P('Grâce à l’empreinte optique et à la conception numérique, le cabinet travaille avec ses laboratoires partenaires sans délai d’envoi des empreintes.'),
      H3('Les prothèses réalisées'),
      UL(['Couronnes et bridges en céramique ou zircone', 'Prothèses sur implants', 'Prothèses amovibles complètes ou partielles', 'Gouttières de protection et de bruxisme']),
      P('Un certificat de conformité et la traçabilité des matériaux vous sont remis avec chaque prothèse.'),
    ),
  },
  {
    slug: 'x-guide-r',
    name: 'X-Guide®',
    shortDescription: 'Une navigation 3D en temps réel guide la position, l’angle et la profondeur de chaque implant pendant la pose.',
    photo: 6627345,
    alt: 'Écran de planification implantaire en 3D',
    highlighted: true,
    learnMoreUrl: 'https://www.nobelbiocare.com/xguide',
    longDescription: rich(
      P('**X-Guide®** est un système de navigation chirurgicale dynamique, comparable à un GPS pour la pose d’implants.'),
      P('À partir de la radio 3D, le praticien planifie la position idéale de l’implant. Pendant l’intervention, l’écran affiche en temps réel la position, l’angle et la profondeur du foret.'),
      H3('Les bénéfices'),
      UL(['Une pose précise, au millimètre près.', 'Une chirurgie moins invasive et des suites plus simples.', 'Pas besoin de guide chirurgical imprimé : le plan peut être ajusté le jour même.']),
    ),
  },
];

// ──────────────────────────── Specialties ────────────────────────────

/** Treatments offered per specialty slug, as [name, description]. */
export const specialtyTreatments: Record<string, [string, string][]> = {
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


export const specialties: SeedSpecialty[] = [
  {
    slug: 'omnipratique',
    beforeAfter: {
      photo: 3762402,
      crop: { x: 0.12, y: 0.18, w: 0.6 },
      teeth: [0.25, 0.29, 0.72, 0.485],
      stain: 0.85,
      beforeAlt: 'Sourire aux dents ternies avant un détartrage et un polissage',
      afterAlt: 'Le même sourire, dents propres et éclatantes après le détartrage',
    },
    name: 'Omnipratique',
    icon: 'omnipratique.png',
    iconAlt: 'Dent avec une croix de soin',
    shortDescription: 'Soins courants, prévention et suivi global de votre santé bucco-dentaire.',
    longDescription: rich(
      P("L'omnipratique couvre l'ensemble des soins du quotidien. C'est le point de départ de votre suivi : **bilan, prévention, soins**, et orientation vers un spécialiste si nécessaire."),
      H3('Les soins proposés'),
      UL(['Bilan bucco-dentaire et radiographies', 'Détartrage et polissage', 'Soins des caries et restaurations', 'Dévitalisations', 'Extractions simples']),
      P('Un examen régulier permet de repérer tôt les problèmes et d’éviter des soins plus lourds.'),
    ),
    faq: [
      { question: 'À quelle fréquence consulter ?', answer: 'En général une fois par an, parfois plus souvent selon votre situation. Votre praticien vous indique le rythme adapté.' },
      { question: 'Le détartrage est-il remboursé ?', answer: 'Oui, le détartrage est pris en charge par l’Assurance maladie, dans la limite de deux séances par an.' },
      { question: 'Une carie fait-elle toujours mal ?', answer: 'Non, une carie débutante est souvent indolore. C’est pourquoi un contrôle régulier est important.' },
    ],
  },
  {
    slug: 'implantologie',
    name: 'Implantologie',
    icon: 'implantologie.png',
    iconAlt: 'Implant dentaire surmonté d’une couronne',
    shortDescription: 'Remplacer une ou plusieurs dents avec un bilan complet et une planification précise.',
    longDescription: rich(
      P("L'implantologie permet de remplacer des dents absentes grâce à des **racines artificielles en titane** posées dans l'os. Une couronne est ensuite fixée sur l'implant."),
      H3('Les étapes'),
      OL(['Bilan clinique et radio 3D', 'Planification numérique de l’implant', 'Pose de l’implant, guidée par navigation X-Guide®', 'Cicatrisation de 2 à 4 mois', 'Pose de la couronne définitive']),
      P('Les implants utilisés sont tracés : le numéro de lot vous est remis après l’intervention.'),
    ),
    faq: [
      { question: 'La pose est-elle douloureuse ?', answer: 'Elle se fait sous anesthésie locale. Une gêne modérée est possible les jours suivants, calmée par le traitement prescrit.' },
      { question: "Et si l'os est insuffisant ?", answer: "Selon le volume osseux, une greffe peut être nécessaire avant ou pendant la pose. C'est évalué lors du bilan en radio 3D." },
      { question: 'Combien de temps dure un implant ?', answer: 'Bien entretenu et suivi régulièrement, un implant peut durer de nombreuses années. L’hygiène et l’arrêt du tabac sont déterminants.' },
    ],
  },
  {
    slug: 'parodontologie',
    name: 'Parodontologie',
    icon: 'parodontologie.png',
    iconAlt: 'Dent dans sa gencive',
    shortDescription: 'Gencives et tissus de soutien : saignements, déchaussement, suivi régulier.',
    longDescription: rich(
      P("La parodontologie s'intéresse aux **gencives et à l'os** qui soutiennent vos dents. Sans traitement, une inflammation peut évoluer vers un déchaussement."),
      H3('Les signes qui doivent alerter'),
      UL(['Gencives qui saignent au brossage', 'Gencives rouges ou gonflées', 'Mauvaise haleine persistante', 'Dents qui bougent ou qui paraissent plus longues']),
      H3('La prise en charge'),
      P('Après un bilan parodontal, le traitement repose sur un **surfaçage** (nettoyage en profondeur sous la gencive) puis un suivi de maintenance régulier.'),
    ),
    faq: [
      { question: 'Mes gencives saignent, est-ce grave ?', answer: 'Un saignement répété est un signe d’inflammation et mérite toujours un avis. Un examen permet de faire le point.' },
      { question: 'Le surfaçage est-il douloureux ?', answer: 'Il est réalisé sous anesthésie locale. Une sensibilité peut apparaître quelques jours après.' },
      { question: 'Le tabac a-t-il un impact ?', answer: 'Oui, le tabac aggrave les maladies des gencives et masque souvent les saignements.' },
    ],
  },
  {
    slug: 'esthetique',
    beforeAfter: {
      photo: 12474261,
      teeth: [0.07, 0.43, 0.77, 0.7],
      stain: 0.85,
      beforeAlt: 'Sourire aux dents jaunies avant un blanchiment',
      afterAlt: 'Le même sourire, dents blanchies après le traitement',
    },
    name: 'Esthétique',
    icon: 'esthetique.png',
    iconAlt: 'Dent éclatante avec deux étincelles',
    shortDescription: "Harmoniser l'apparence de votre sourire, avec discrétion.",
    longDescription: rich(
      P("L'esthétique dentaire vise un **sourire naturel et harmonieux**. Chaque projet est défini avec vous, après examen, photos et simulation."),
      H3('Les solutions'),
      UL(['Blanchiment au fauteuil ou en gouttières', 'Facettes en céramique', 'Restaurations invisibles en composite ou céramique', 'Alignement discret par aligneurs']),
      P('Les soins esthétiques sont réalisés uniquement sur des dents et des gencives en bonne santé.'),
    ),
    faq: [
      { question: 'Le blanchiment abîme-t-il les dents ?', answer: 'Réalisé sous contrôle d’un praticien, avec des produits conformes, il n’abîme pas l’émail. Une sensibilité passagère est possible.' },
      { question: 'Combien de temps durent des facettes ?', answer: 'Des facettes en céramique durent de nombreuses années avec une bonne hygiène et un suivi régulier.' },
      { question: 'Les résultats sont-ils garantis ?', answer: 'Chaque situation est différente : votre praticien vous présente ce qui est réaliste lors de la consultation.' },
    ],
  },
  {
    slug: 'orthodontie',
    name: 'Orthodontie',
    icon: 'orthodontie.png',
    iconAlt: 'Gouttière d’alignement transparente',
    shortDescription: 'Aligner les dents, pour les enfants comme pour les adultes.',
    longDescription: rich(
      P("L'orthodontie déplace les dents pour retrouver un **alignement harmonieux** et améliorer la mastication, la respiration et l’élocution."),
      H3('Les appareils'),
      UL(['Appareils fixes à attaches métalliques ou céramiques', 'Aligneurs transparents amovibles', 'Appareils fonctionnels pour les enfants']),
      P('Le traitement se termine par une contention, pour stabiliser le résultat dans le temps.'),
    ),
    faq: [
      { question: 'Y a-t-il un âge pour commencer ?', answer: 'Un premier avis est conseillé vers 6-7 ans. Chez l’adulte, il n’y a pas d’âge limite si les gencives sont saines.' },
      { question: 'Combien de temps dure un traitement ?', answer: 'En moyenne de 12 à 24 mois selon la situation. La durée est précisée lors du bilan.' },
      { question: 'Les aligneurs sont-ils visibles ?', answer: 'Ils sont transparents et très discrets. Ils doivent être portés environ 22 heures par jour.' },
    ],
  },
  {
    slug: 'soins-dentaires-enfants',
    name: 'Pédodontie',
    icon: 'soins-dentaires-enfants.png',
    iconAlt: 'Petite dent de lait à côté d’une dent adulte',
    shortDescription: 'Des soins adaptés aux enfants, dans un cadre rassurant.',
    longDescription: rich(
      P('La pédodontie accompagne les plus jeunes avec une approche **douce et pédagogique**, pour que la visite chez le dentiste reste un bon souvenir.'),
      H3('Ce que nous proposons'),
      UL(['Examens de prévention dès 3 ans', 'Apprentissage du brossage', 'Scellement des sillons sur les molaires', 'Soins des dents de lait et des dents définitives']),
      P('Le programme **M’T dents** permet un examen pris en charge à 100 % à 3, 6, 9, 12, 15, 18, 21 et 24 ans.'),
    ),
    faq: [
      { question: 'À quel âge la première visite ?', answer: 'Dès 3 ans, ou plus tôt en cas de question. Une première visite sans soin aide l’enfant à se familiariser avec le cabinet.' },
      { question: 'Faut-il soigner les dents de lait ?', answer: 'Oui : une carie sur une dent de lait peut faire mal, s’infecter et abîmer la dent définitive en dessous.' },
      { question: 'Comment préparer mon enfant ?', answer: 'Présentez la visite simplement, sans mots qui font peur. L’équipe prend le temps d’expliquer chaque geste.' },
    ],
  },
];

// ────────────────────────────── Advice ──────────────────────────────

const callUs = QUOTE('Contactez le cabinet si la douleur augmente après 3 jours, si le saignement ne s’arrête pas ou si vous avez de la fièvre.');

export const advice: SeedAdvice[] = [
  // Post-operative
  {
    slug: 'apres-une-extraction-dentaire',
    title: 'Après une extraction dentaire',
    category: 'postOperative',
    publishedAt: '2026-12-15',
    excerpt: 'Les bons réflexes des premières heures et des jours suivants pour une cicatrisation rapide et sans complication.',
    videoUrl: 'https://www.youtube.com/watch?v=qZnHvgAm_js',
    pdf: true,
    body: rich(
      P('Une gêne, un léger gonflement ou un petit saignement sont normaux après une extraction. Les consignes remises par votre praticien restent prioritaires sur cette fiche.'),
      H2('Les premières heures'),
      UL(['Mordez sur la compresse pendant **30 minutes**.', 'Ne crachez pas et ne faites pas de bain de bouche le premier jour : le caillot doit se former.', 'Attendez la fin de l’anesthésie avant de manger.', 'Appliquez du froid sur la joue, 10 minutes toutes les heures.']),
      H2('Les jours suivants'),
      P('Mangez **mou et tiède** et mâchez de l’autre côté. Reprenez le brossage dès le lendemain en évitant la zone opérée. Évitez le tabac pendant au moins 72 heures.'),
      H2('Quand nous appeler ?'),
      callUs,
    ),
  },
  {
    slug: 'apres-la-pose-d-un-implant',
    title: "Après la pose d'un implant",
    category: 'postOperative',
    publishedAt: '2026-11-28',
    excerpt: 'Repos, froid, alimentation adaptée et hygiène douce : comment favoriser la bonne intégration de votre implant.',
    videoUrl: 'https://www.youtube.com/watch?v=S2tbX5p2VD8',
    pdf: true,
    body: rich(
      P('La pose d’un implant est une petite chirurgie. Les suites sont en général simples si quelques règles sont respectées.'),
      H2('Le jour de l’intervention'),
      UL(['Appliquez du froid sur la joue par séances de 10 minutes.', 'Dormez la tête légèrement surélevée.', 'Prenez le traitement prescrit à heures régulières.']),
      H2('Pendant la cicatrisation'),
      UL(['Ne mâchez pas sur l’implant tant que la couronne n’est pas posée.', 'Brossez la zone avec la brosse chirurgicale fournie.', 'Faites les bains de bouche prescrits, après les repas.', '**Ne fumez pas** : le tabac est la première cause d’échec des implants.']),
      H2('Le suivi'),
      P('Un contrôle est prévu après 10 jours pour vérifier la cicatrisation et retirer les fils si besoin.'),
      callUs,
    ),
  },
  {
    slug: 'apres-l-extraction-des-dents-de-sagesse',
    title: "Après l'extraction des dents de sagesse",
    category: 'postOperative',
    publishedAt: '2026-11-10',
    excerpt: 'Gonflement, alimentation, reprise des activités : ce qui est normal et ce qui doit vous alerter après l’intervention.',
    videoUrl: 'https://www.youtube.com/watch?v=fUVntyeZzfc',
    pdf: false,
    body: rich(
      P('L’extraction des dents de sagesse est fréquente. Un gonflement des joues est normal : il est maximal vers le **deuxième ou troisième jour** puis diminue.'),
      H2('Pour limiter le gonflement'),
      UL(['Appliquez du froid sur les joues pendant les 48 premières heures.', 'Évitez le sport et les efforts pendant quelques jours.', 'Dormez la tête surélevée.']),
      H2('Que manger ?'),
      P('Purées, compotes, yaourts, soupes tièdes. Évitez les aliments durs, épicés ou en petits morceaux (riz, graines) qui peuvent se loger dans les plaies.'),
      H2('Quand nous appeler ?'),
      callUs,
    ),
  },
  {
    slug: 'apres-un-surfacage-radiculaire',
    title: 'Après un surfaçage radiculaire',
    category: 'postOperative',
    publishedAt: '2026-10-22',
    excerpt: 'Sensibilité, saignements légers, nouvelles habitudes d’hygiène : les conseils après un traitement des gencives.',
    pdf: true,
    body: rich(
      P('Le surfaçage nettoie en profondeur les racines sous la gencive. Il est normal que les gencives soient sensibles quelques jours.'),
      H2('Les jours qui suivent'),
      UL(['Une **sensibilité au froid** peut apparaître : utilisez un dentifrice pour dents sensibles.', 'De légers saignements sont possibles au brossage.', 'Les gencives peuvent se rétracter un peu en dégonflant : c’est le signe qu’elles guérissent.']),
      H2('Votre hygiène'),
      P('Brossez avec une brosse **souple**, et utilisez chaque jour les brossettes interdentaires conseillées par votre praticien.'),
      H2('La maintenance'),
      P('Un contrôle est prévu 2 à 3 mois après le traitement, puis des séances de maintenance régulières.'),
    ),
  },
  {
    slug: 'apres-la-pose-d-une-couronne',
    title: "Après la pose d'une couronne",
    category: 'postOperative',
    publishedAt: '2026-10-05',
    excerpt: 'Une couronne s’entretient comme une dent naturelle. Quelques conseils pour qu’elle dure longtemps.',
    pdf: true,
    body: rich(
      P('Votre couronne est posée : elle protège la dent et lui rend sa forme. Il faut parfois quelques jours pour s’y habituer.'),
      H2('Les premiers jours'),
      UL(['Une légère sensibilité au chaud ou au froid peut apparaître.', 'Si vous sentez que la couronne touche en premier en fermant la bouche, appelez le cabinet pour un réglage.']),
      H2('Au quotidien'),
      UL(['Brossez-la comme vos autres dents, en insistant au bord de la gencive.', 'Passez le fil ou une brossette entre les dents chaque jour.', 'Évitez de croquer des objets durs (stylos, glaçons, noyaux).']),
      P('La dent sous la couronne peut toujours avoir une carie : un contrôle annuel reste indispensable.'),
    ),
  },

  // Hygiene
  {
    slug: 'bien-se-brosser-les-dents',
    title: 'Bien se brosser les dents',
    category: 'hygiene',
    publishedAt: '2026-12-18',
    excerpt: 'Deux minutes, deux fois par jour : les gestes essentiels pour un brossage efficace qui respecte les gencives.',
    videoUrl: 'https://www.youtube.com/watch?v=spdFjMfWakk',
    pdf: true,
    body: rich(
      P('Le brossage est le premier geste de prévention. Bien réalisé, il élimine la plaque dentaire et protège les dents comme les gencives.'),
      H2('La bonne méthode'),
      UL(['**2 fois par jour, 2 minutes**, matin et soir.', 'Une brosse **souple**, changée tous les 3 mois.', 'Un dentifrice fluoré.', 'De la gencive vers la dent, sans frotter horizontalement.']),
      H2('Brosse manuelle ou électrique ?'),
      P('Les deux sont efficaces si la technique est bonne. La brosse électrique aide à respecter le temps et la pression.'),
      QUOTE('Après le brossage, crachez le dentifrice mais ne rincez pas : le fluor continue d’agir.'),
    ),
  },
  {
    slug: 'brossettes-et-fil-dentaire',
    title: 'Brossettes et fil dentaire',
    category: 'hygiene',
    publishedAt: '2026-12-02',
    excerpt: 'La brosse à dents ne nettoie pas entre les dents. Brossettes et fil complètent le brossage au quotidien.',
    videoUrl: 'https://www.youtube.com/watch?v=CZ5ZmAy7_Zs',
    pdf: true,
    body: rich(
      P('Les espaces entre les dents représentent près d’un tiers de leur surface. C’est là que commencent beaucoup de caries et de maladies des gencives.'),
      H2('Brossettes interdentaires'),
      UL(['Choisissez la taille indiquée par votre praticien : la brossette doit passer sans forcer.', 'Faites 2 ou 3 allers-retours dans chaque espace.', 'Rincez-la après usage et changez-la chaque semaine.']),
      H2('Fil dentaire'),
      P('Pour les espaces très serrés, glissez le fil entre les dents puis enroulez-le en forme de **C** autour de chaque dent.'),
      QUOTE('Un léger saignement les premiers jours est normal : il disparaît quand la gencive dégonfle.'),
    ),
  },
  {
    slug: 'le-brossage-des-enfants',
    title: 'Le brossage des enfants',
    category: 'hygiene',
    publishedAt: '2026-11-18',
    excerpt: 'Dès la première dent, le brossage s’apprend. Les conseils selon l’âge pour accompagner votre enfant.',
    videoUrl: 'https://www.youtube.com/watch?v=cTXpfiCFEKg',
    pdf: false,
    body: rich(
      P('Les dents de lait sont fragiles et méritent autant d’attention que les dents définitives.'),
      H2('Selon l’âge'),
      UL(['**Dès la première dent** : une brosse adaptée et une trace de dentifrice fluoré pour enfant.', '**De 3 à 6 ans** : une quantité de dentifrice de la taille d’un petit pois, 2 fois par jour.', '**Après 6 ans** : l’enfant se brosse seul, un adulte repasse le soir.']),
      H2('Rendre le brossage agréable'),
      P('Brossez-vous en même temps que lui, utilisez un sablier ou une chanson de deux minutes, et félicitez-le.'),
      QUOTE('Évitez le biberon de lait ou de jus au coucher : c’est une cause fréquente de caries chez les tout-petits.'),
    ),
  },
  {
    slug: 'alimentation-et-caries',
    title: 'Alimentation et caries',
    category: 'hygiene',
    publishedAt: '2026-10-30',
    excerpt: 'Ce n’est pas seulement la quantité de sucre qui compte, mais aussi la fréquence. Les habitudes qui protègent vos dents.',
    pdf: true,
    body: rich(
      P('Après chaque prise sucrée, les bactéries de la plaque produisent des acides qui attaquent l’émail pendant environ **30 minutes**.'),
      H2('Les bons réflexes'),
      UL(['Limitez le grignotage entre les repas.', 'Préférez l’eau aux sodas et jus de fruits.', 'Gardez les sucreries pour la fin du repas.', 'Attention aux aliments collants (bonbons, fruits secs).']),
      H2('Les aliments amis des dents'),
      P('Les produits laitiers, les fruits et légumes croquants et l’eau aident à protéger l’émail.'),
    ),
  },
  {
    slug: 'entretenir-sa-prothese-amovible',
    title: 'Entretenir sa prothèse amovible',
    category: 'hygiene',
    publishedAt: '2026-10-12',
    excerpt: 'Une prothèse amovible se nettoie chaque jour, comme des dents naturelles. Les gestes pour la garder propre et confortable.',
    pdf: true,
    body: rich(
      P('Une prothèse mal nettoyée retient la plaque et peut irriter la gencive ou provoquer une mauvaise haleine.'),
      H2('Chaque jour'),
      OL(['Retirez la prothèse et rincez-la après les repas.', 'Brossez-la avec une brosse spécifique et du savon doux, au-dessus d’un lavabo rempli d’eau pour éviter la casse.', 'Brossez aussi vos gencives et vos dents restantes.']),
      H2('La nuit'),
      P('Sauf avis contraire de votre praticien, retirez la prothèse la nuit et conservez-la au sec dans une boîte propre.'),
      QUOTE('N’utilisez pas de dentifrice abrasif ni d’eau de Javel : ils rayent et abîment la résine.'),
    ),
  },
];
