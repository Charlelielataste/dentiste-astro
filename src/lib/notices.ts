/**
 * Notices from the practice (banner or pop-up): helpers shared by the build and the browser.
 * The site is static, so the dates are checked again in the browser: a notice appears and
 * disappears on its own days without waiting for a rebuild.
 */

/** Today in Paris as YYYY-MM-DD, the format of the notice dates (string comparison is enough). */
export function parisToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

import { CLOSURE_NOTICE_DAYS_BEFORE } from '../../studio/shared/notices';
import type { Closure, Notice } from '../data/content';

export const isLive = (n: { startsOn?: string | null; endsOn?: string | null }, today: string) =>
  (!n.startsOn || n.startsOn <= today) && (!n.endsOn || today <= n.endsOn);

/**
 * Short id derived from the content: a visitor who closed the pop-up sees it again once
 * the practice changes its text or its dates, never before.
 */
export function noticeId(n: object): string {
  let hash = 0x811c9dc5;
  for (const char of JSON.stringify(n)) {
    hash ^= char.codePointAt(0)!;
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

/** localStorage key holding the id of the last pop-up closed (the banner cannot be closed). */
export const DISMISSED_POPUP_KEY = 'notice-dismissed:popup';

const DAY_MS = 86_400_000;

/** YYYY-MM-DD shifted by a number of days. */
export const addDays = (date: string, days: number) => new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);

/** "vendredi 26 décembre" */
export const frenchDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });

/** True when the practice is closed on this day (YYYY-MM-DD) because of the exceptional closure. */
export const isClosedOn = (date: string, c: Pick<Closure, 'startsOn' | 'endsOn'> | null) =>
  !!c && c.startsOn <= date && date <= (c.endsOn || c.startsOn);

/** Banner announcing a closure, from a few days before until its last day. */
export function closureNotice(c: Closure): Notice {
  const last = c.endsOn || c.startsOn;
  const when = last === c.startsOn ? `le ${frenchDate(c.startsOn)}` : `du ${frenchDate(c.startsOn)} au ${frenchDate(last)} inclus`;
  return {
    icon: 'calendar',
    title: c.reason || 'Fermeture exceptionnelle',
    message: `Le cabinet est fermé ${when}.`,
    link: { label: 'Dentiste de garde', href: '/#urgences' },
    startsOn: addDays(c.startsOn, -CLOSURE_NOTICE_DAYS_BEFORE),
    endsOn: last,
  };
}
