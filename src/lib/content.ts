/**
 * Content access layer.
 * - Team, configuration, specialties (with their treatments), technologies and advice: Sanity, falling back to local data when SANITY_PROJECT_ID is not set.
 * - Everything else: local data (src/data/content.ts), to be migrated to Sanity the same way.
 * Components only call these functions: this is the only file that changes during a migration.
 */
import * as d from '../data/content';
import type { AdviceArticle, Entry, Member, Category, Treatment } from '../data/content';
import { sanity, portraitUrl, squareUrl, landscapeUrl } from './sanity';
import { richTextToHtml, type RichText } from './richText';
import { closureNotice, noticeId, parisToday } from './notices';
import { NOTICE_BUTTON_PRESETS, type NoticeButtonAction } from '../../studio/shared/notices';

/** Also used as the URL segment of the detail pages, hence the French value. */
export type EntryType = 'specialites' | 'technologies';

export const getSettings = async () => d.settings;
export const getLegal = async () => d.legal;
export const getAdviceCategories = async () => d.adviceCategories;

/* ---------- Banner, pop-up and exceptional closure (Sanity configuration, one of each) ---------- */

type SanityButton = { action?: NoticeButtonAction; label?: string; url?: string } | null;
type SanityNotice = Omit<d.Notice, 'link'> & { button?: SanityButton };

const NOTICES_QUERY = `*[_type == "configuration" && _id == "configuration"][0]{
  "banner": select(banner.enabled && defined(banner.title) && defined(banner.message) => banner{ icon, title, message, button, startsOn, endsOn }),
  "popup": select(popup.enabled && defined(popup.title) && defined(popup.message) => popup{ icon, title, message, button, startsOn, endsOn }),
  "closure": select(defined(closure.startsOn) => closure{ startsOn, endsOn, reason, "announce": coalesce(announce, true) })
}`;

const SITE_HOST = new URL(import.meta.env.SITE ?? 'https://example.invalid').host;

/** Button of a notice: the ready-made targets are resolved here, so the practice never types tel: or /#urgences. */
function noticeLink(button: SanityButton | undefined): d.Notice['link'] {
  const action = button?.action;
  if (!action || action === 'none') return null;
  if (action === 'custom') {
    if (!button?.url || !button.label) return null;
    const url = new URL(button.url, 'https://local.invalid');
    const external = /^https?:$/.test(url.protocol) && url.host !== 'local.invalid' && url.host !== SITE_HOST;
    return { label: button.label, href: button.url, external };
  }
  const href = { phone: d.settings.phoneHref, emergencies: '/#urgences', contact: '/#contact' }[action];
  return { label: button?.label || NOTICE_BUTTON_PRESETS[action].label, href };
}

const toNotice = ({ button, ...n }: SanityNotice, defaultIcon: d.Notice['icon']): d.Notice => ({
  ...n,
  icon: n.icon || defaultIcon,
  link: noticeLink(button),
});

type Notices = { banner: d.Notice | null; popup: d.Notice | null; closure: d.Closure | null };
let noticesCache: Promise<Notices> | undefined;
const fetchNotices = () =>
  (noticesCache ??= sanity
    ? sanity
        .fetch<{ banner: SanityNotice | null; popup: SanityNotice | null; closure: d.Closure | null } | null>(NOTICES_QUERY)
        .then((doc) => ({
          banner: doc?.banner ? toNotice(doc.banner, 'clock') : null,
          popup: doc?.popup ? toNotice(doc.popup, 'info') : null,
          closure: doc?.closure ?? null,
        }))
    : // No mock data: notices are tested from the Studio.
      Promise.resolve({ banner: null, popup: null, closure: null }));

const notOver = (n: d.Notice | null, today = parisToday()) => !!n && (!n.endsOn || today <= n.endsOn);
const withId = (n: d.Notice) => ({ ...n, id: noticeId(n) });

/** Exceptional closure entered in the Studio, for the opening status. */
export const getClosure = async () => (await fetchNotices()).closure;

/**
 * Banners still to come or running on the build day: the one written in the Studio, then the one
 * generated for the closure. The page shows the first one running, so the written one wins.
 */
export async function getBanners(): Promise<(d.Notice & { id: string })[]> {
  const { banner, closure } = await fetchNotices();
  return [banner, closure?.announce ? closureNotice(closure) : null].filter((n): n is d.Notice => notOver(n)).map(withId);
}

/** Pop-up of the home page, unless it is over. */
export async function getPopup(): Promise<(d.Notice & { id: string }) | null> {
  const { popup } = await fetchNotices();
  return popup && notOver(popup) ? withId(popup) : null;
}

export async function getEntries(type: EntryType): Promise<Entry[]> {
  if (type === 'specialites') return getSpecialties();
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
  "description": coalesce(description, [])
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
  /** Team cards on the home page: dark glass (true) or white (false). */
  glassTeamCards: boolean;
}

const CONFIGURATION_QUERY = `*[_type == "configuration" && _id == "configuration"][0]{ officePhoto, glassTeamCards }`;

let configurationCache: Promise<Configuration> | undefined;

/** Site settings entered in the Studio. Empty values when Sanity is not configured or the document is missing. */
export function getConfiguration(): Promise<Configuration> {
  if (!sanity) return Promise.resolve({ officePhoto: null, glassTeamCards: false });
  configurationCache ??= sanity
    .fetch<{ officePhoto?: { asset?: unknown; alt?: string }; glassTeamCards?: boolean } | null>(CONFIGURATION_QUERY)
    .then((doc) => {
      const photo = doc?.officePhoto;
      const src = photo?.asset ? squareUrl(photo) : null;
      return {
        officePhoto: src ? { src, alt: photo?.alt || 'Le Cabinet Dentaire du Redon' } : null,
        glassTeamCards: doc?.glassTeamCards === true,
      };
    });
  return configurationCache;
}

/* ---------- Specialties (Sanity) ---------- */

type SanityImage = { asset?: unknown; alt?: string } | null;

const SPECIALTIES_QUERY = `*[_type == "specialty" && defined(slug.current)] | order(sortOrder asc, name asc){
  "slug": slug.current,
  "title": name,
  "short": coalesce(shortDescription, ""),
  "intro": coalesce(longDescription, []),
  "icon": icon{ "src": asset->url, alt },
  beforePhoto,
  afterPhoto,
  "faq": coalesce(faq[defined(question) && defined(answer)]{ "q": question, "a": answer }, []),
  "treatments": coalesce(treatments[defined(name)]{ name, "description": coalesce(description, "") }, [])
}`;

/** Photo cropped to 4:3 around the hotspot, or null when nothing is uploaded. */
const landscapePhoto = (image: SanityImage, fallbackAlt: string) => {
  const src = image?.asset ? landscapeUrl(image) : null;
  return src ? { src, alt: image?.alt || fallbackAlt } : null;
};

let specialtiesCache: Promise<Entry[]> | undefined;

/**
 * Specialties in the order defined in the Studio: descriptions, icon, before / after photos, FAQ.
 * Local data when Sanity is not configured.
 */
export function getSpecialties(): Promise<Entry[]> {
  if (!sanity) return Promise.resolve(d.specialties);
  specialtiesCache ??= sanity
    .fetch<
      {
        slug: string;
        title: string;
        short: string;
        intro: RichText;
        icon: { src?: string; alt?: string } | null;
        beforePhoto: SanityImage;
        afterPhoto: SanityImage;
        faq: { q: string; a: string }[];
        treatments: Treatment[];
      }[]
    >(SPECIALTIES_QUERY)
    .then((rows) =>
      rows.map(({ slug, title, short, intro, icon, beforePhoto, afterPhoto, faq, treatments }) => {
        const before = landscapePhoto(beforePhoto, `${title} : avant`);
        const after = landscapePhoto(afterPhoto, `${title} : après`);
        return {
          slug,
          title,
          kind: 'tooth' as const,
          short,
          intro,
          faq,
          treatments,
          icon: icon?.src ? { src: icon.src, alt: icon.alt ?? '' } : null,
          beforeAfter: before || after ? { before, after } : null,
        };
      }),
    );
  return specialtiesCache;
}

/* ---------- Technologies (Sanity) ---------- */

const TECHNOLOGIES_QUERY = `*[_type == "technology" && defined(slug.current)] | order(sortOrder asc, name asc){
  "slug": slug.current,
  "title": name,
  "short": coalesce(shortDescription, ""),
  "intro": coalesce(longDescription, []),
  image,
  "alt": image.alt,
  "highlighted": coalesce(highlighted, false),
  learnMoreUrl
}`;

let technologiesCache: Promise<Entry[]> | undefined;

/**
 * Technologies in the order defined in the Studio: name, short and long descriptions, photo, external link.
 * Local data when Sanity is not configured.
 */
export function getTechnologies(): Promise<Entry[]> {
  if (!sanity) return Promise.resolve(d.technologies);
  technologiesCache ??= sanity
    .fetch<{ slug: string; title: string; short: string; intro: RichText; image?: { asset?: unknown }; alt?: string; highlighted: boolean; learnMoreUrl?: string | null }[]>(TECHNOLOGIES_QUERY)
    .then((rows) =>
      rows.map(({ slug, title, short, intro, image, alt, highlighted, learnMoreUrl }) => {
        const src = image?.asset ? landscapeUrl(image) : null;
        return {
          slug,
          title,
          kind: 'sparkle' as const,
          short,
          intro,
          image: src ? { src, alt: alt || title } : null,
          highlighted,
          learnMoreUrl: learnMoreUrl ?? null,
        };
      }),
    );
  return technologiesCache;
}

/* ---------- Advice (Sanity) ---------- */

const ADVICE_QUERY = `*[_type == "advice" && defined(slug.current) && defined(category) && defined(publishedAt)] | order(publishedAt desc, title asc){
  "slug": slug.current,
  title,
  category,
  publishedAt,
  "excerpt": coalesce(excerpt, ""),
  "body": coalesce(body, []),
  "videoUrl": videoUrl,
  "pdfUrl": pdf.asset->url
}`;

type AdviceRow = Omit<AdviceArticle, 'body'> & { body: RichText };

let adviceRowsCache: Promise<AdviceRow[]> | undefined;
const fetchAdviceRows = () => (adviceRowsCache ??= sanity!.fetch<AdviceRow[]>(ADVICE_QUERY));

let adviceCache: Promise<AdviceArticle[]> | undefined;

/**
 * Advice articles, newest first. The video and the PDF are optional: null hides the player / the button.
 * Local data when Sanity is not configured.
 */
export function getAdvice(): Promise<AdviceArticle[]> {
  if (!sanity) return Promise.resolve([...d.advice].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)));
  adviceCache ??= fetchAdviceRows().then((rows) =>
    rows.map(({ body, pdfUrl, videoUrl, ...article }) => ({
      ...article,
      body: richTextToHtml(body),
      videoUrl: videoUrl || null,
      // Copied at build by src/pages/conseils/[slug].pdf.ts: served by the host, not the Sanity CDN
      pdfUrl: pdfUrl ? `/conseils/${article.slug}.pdf` : null,
    })),
  );
  return adviceCache;
}

/** Sanity CDN URL of each advice PDF, by slug, for the build-time copy. Empty without Sanity. */
export async function getAdvicePdfSources(): Promise<{ slug: string; sourceUrl: string }[]> {
  if (!sanity) return [];
  return (await fetchAdviceRows()).flatMap(({ slug, pdfUrl }) => (pdfUrl ? [{ slug, sourceUrl: pdfUrl }] : []));
}
