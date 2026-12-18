/**
 * Couche d'accès au contenu.
 * - Équipe : Sanity (document « membre »), avec repli sur les données locales si SANITY_PROJECT_ID n'est pas défini.
 * - Le reste : données locales (src/data/content.ts), à migrer vers Sanity de la même façon.
 * Les composants n'appellent que ces fonctions : seul ce fichier change lors d'une migration.
 */
import * as d from '../data/content';
import type { Entry, Membre, Categorie } from '../data/content';
import { sanity, portraitUrl, squareUrl } from './sanity';

export type EntryType = 'traitements' | 'technologies';

export const getSettings = async () => d.settings;
export const getStats = async () => d.stats;
export const getSpecialites = async () => d.specialites;
export const getConseils = async () => d.conseils;
export const getValeurs = async () => d.valeurs;

export async function getEntries(type: EntryType): Promise<Entry[]> {
  if (type === 'traitements') return d.specialites;
  return getTechnologies();
}

/* ---------- Équipe (Sanity) ---------- */

const MEMBRES_QUERY = `*[_type == "membre" && defined(slug.current)] | order(ordre asc, nom asc){
  "slug": slug.current,
  categorie,
  prenom,
  nom,
  photo,
  "alt": photo.alt,
  "specialites": coalesce(specialites, []),
  "description": coalesce(description, "")
}`;

type MembreSanity = Omit<Membre, 'photo'> & { photo?: { asset?: unknown }; alt?: string };

let membresCache: Promise<Membre[]> | undefined;

/** Tous les membres, dans l'ordre défini dans le Studio. Données locales si Sanity n'est pas configuré. */
export function getMembres(): Promise<Membre[]> {
  if (!sanity) return Promise.resolve(d.membres);
  membresCache ??= sanity.fetch<MembreSanity[]>(MEMBRES_QUERY).then((rows) =>
    rows.map(({ photo, alt, ...m }) => {
      const src = photo?.asset ? portraitUrl(photo) : null;
      return { ...m, nom: m.nom ?? '', photo: src ? { src, alt: alt || nomComplet(m) } : null };
    }),
  );
  return membresCache;
}

export const getMembresParCategorie = async (categorie: Categorie) =>
  (await getMembres()).filter((m) => m.categorie === categorie);

/** « Dr Prénom Nom » pour les dentistes, « Prénom Nom » sinon. */
export const nomComplet = (m: Pick<Membre, 'categorie' | 'prenom' | 'nom'>) =>
  [m.categorie === 'dentiste' ? 'Dr' : '', m.prenom, m.nom].filter(Boolean).join(' ');

/* ---------- Configuration (Sanity, document unique) ---------- */

export interface Configuration {
  photoCabinet: { src: string; alt: string } | null;
}

const CONFIGURATION_QUERY = `*[_type == "configuration" && _id == "configuration"][0]{ photoCabinet }`;

let configurationCache: Promise<Configuration> | undefined;

/** Réglages du site saisis dans le Studio. Valeurs vides si Sanity n'est pas configuré ou le document absent. */
export function getConfiguration(): Promise<Configuration> {
  if (!sanity) return Promise.resolve({ photoCabinet: null });
  configurationCache ??= sanity
    .fetch<{ photoCabinet?: { asset?: unknown; alt?: string } } | null>(CONFIGURATION_QUERY)
    .then((doc) => {
      const photo = doc?.photoCabinet;
      const src = photo?.asset ? squareUrl(photo) : null;
      return { photoCabinet: src ? { src, alt: photo?.alt || 'Le Cabinet Dentaire du Redon' } : null };
    });
  return configurationCache;
}

/* ---------- Technologies (Sanity) ---------- */

const TECHNOLOGIES_QUERY = `*[_type == "technologie" && defined(slug.current)] | order(ordre asc, nom asc){
  "slug": slug.current,
  "title": nom,
  "short": coalesce(descriptionCourte, ""),
  "intro": coalesce(descriptionLongue, ""),
  "icone": icone.asset->url,
  "alt": icone.alt
}`;

let technologiesCache: Promise<Entry[]> | undefined;

/**
 * Technologies dans l'ordre défini dans le Studio : nom, descriptions courte et longue, icône.
 * Les points clés restent vides pour l'instant (masqués par les composants). Données locales si Sanity n'est pas configuré.
 */
export function getTechnologies(): Promise<Entry[]> {
  if (!sanity) return Promise.resolve(d.technologies);
  technologiesCache ??= sanity
    .fetch<{ slug: string; title: string; short: string; intro: string; icone?: string; alt?: string }[]>(TECHNOLOGIES_QUERY)
    .then((rows) =>
      rows.map(({ slug, title, short, intro, icone, alt }) => ({
        slug,
        title,
        kind: 'sparkle' as const,
        short,
        intro,
        points: [],
        icone: icone ? { src: icone, alt: alt ?? '' } : null,
      })),
    );
  return technologiesCache;
}
