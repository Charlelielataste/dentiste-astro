/**
 * Content access layer.
 * - Team, configuration and technologies: Sanity, falling back to local data when SANITY_PROJECT_ID is not set.
 * - Everything else: local data (src/data/content.ts), to be migrated to Sanity the same way.
 * Components only call these functions: this is the only file that changes during a migration.
 */
import * as d from '../data/content';
import type { Entry, Member, Category } from '../data/content';
import { sanity, portraitUrl, squareUrl } from './sanity';

/** Also used as the URL segment of the detail pages, hence the French value. */
export type EntryType = 'traitements' | 'technologies';

export const getSettings = async () => d.settings;
export const getLegal = async () => d.legal;
export const getStats = async () => d.stats;
export const getTreatments = async () => d.treatments;
/** Advice articles, newest first. */
export const getAdvice = async () => [...d.advice].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
export const getAdviceCategories = async () => d.adviceCategories;
export const getValues = async () => d.values;

export async function getEntries(type: EntryType): Promise<Entry[]> {
  if (type === 'traitements') return getTreatments();
  return getTechnologies();
}

/* ---------- Team (Sanity) ---------- */

const MEMBERS_QUERY = `*[_type == "member" && defined(slug.current)] | order(sortOrder asc, lastName asc){
  "slug": slug.current,
  category,
  firstName,
  lastName,
  photo,
  "alt": photo.alt,
  "specialties": coalesce(specialties, []),
  "description": coalesce(description, "")
}`;

type SanityMember = Omit<Member, 'photo'> & { photo?: { asset?: unknown }; alt?: string };

let membersCache: Promise<Member[]> | undefined;

/** All members, in the order defined in the Studio. Local data when Sanity is not configured. */
export function getMembers(): Promise<Member[]> {
  if (!sanity) return Promise.resolve(d.members);
  membersCache ??= sanity.fetch<SanityMember[]>(MEMBERS_QUERY).then((rows) =>
    rows.map(({ photo, alt, ...m }) => {
      const src = photo?.asset ? portraitUrl(photo) : null;
      return { ...m, lastName: m.lastName ?? '', photo: src ? { src, alt: alt || fullName(m) } : null };
    }),
  );
  return membersCache;
}

export const getMembersByCategory = async (category: Category) =>
  (await getMembers()).filter((m) => m.category === category);

/** "Dr First Last" for dentists, "First Last" otherwise. */
export const fullName = (m: Pick<Member, 'category' | 'firstName' | 'lastName'>) =>
  [m.category === 'dentist' ? 'Dr' : '', m.firstName, m.lastName].filter(Boolean).join(' ');

/* ---------- Configuration (Sanity, single document) ---------- */

export interface Configuration {
  officePhoto: { src: string; alt: string } | null;
}

const CONFIGURATION_QUERY = `*[_type == "configuration" && _id == "configuration"][0]{ officePhoto }`;

let configurationCache: Promise<Configuration> | undefined;

/** Site settings entered in the Studio. Empty values when Sanity is not configured or the document is missing. */
export function getConfiguration(): Promise<Configuration> {
  if (!sanity) return Promise.resolve({ officePhoto: null });
  configurationCache ??= sanity
    .fetch<{ officePhoto?: { asset?: unknown; alt?: string } } | null>(CONFIGURATION_QUERY)
    .then((doc) => {
      const photo = doc?.officePhoto;
      const src = photo?.asset ? squareUrl(photo) : null;
      return { officePhoto: src ? { src, alt: photo?.alt || 'Le Cabinet Dentaire du Redon' } : null };
    });
  return configurationCache;
}

/* ---------- Technologies (Sanity) ---------- */

const TECHNOLOGIES_QUERY = `*[_type == "technology" && defined(slug.current)] | order(sortOrder asc, name asc){
  "slug": slug.current,
  "title": name,
  "short": coalesce(shortDescription, ""),
  "intro": coalesce(longDescription, ""),
  "icon": icon.asset->url,
  "alt": icon.alt
}`;

let technologiesCache: Promise<Entry[]> | undefined;

/**
 * Technologies in the order defined in the Studio: name, short and long descriptions, icon.
 * Key points stay empty for now (hidden by the components). Local data when Sanity is not configured.
 */
export function getTechnologies(): Promise<Entry[]> {
  if (!sanity) return Promise.resolve(d.technologies);
  technologiesCache ??= sanity
    .fetch<{ slug: string; title: string; short: string; intro: string; icon?: string; alt?: string }[]>(TECHNOLOGIES_QUERY)
    .then((rows) =>
      rows.map(({ slug, title, short, intro, icon, alt }) => ({
        slug,
        title,
        kind: 'sparkle' as const,
        short,
        intro,
        points: [],
        icon: icon ? { src: icon, alt: alt ?? '' } : null,
      })),
    );
  return technologiesCache;
}
