/** Minimal typing of the Navigation API, not in every TypeScript DOM lib yet. */
interface NavigationLike {
  currentEntry: { index: number } | null;
  entries(): { key: string; url: string | null }[];
  traverseTo(key: string): unknown;
}

/** Path of a URL of this site, without trailing slash; null for another site or an empty URL. */
export function pathOf(url: string | null): string | null {
  if (!url || !URL.canParse(url)) return null;
  const { origin, pathname } = new URL(url);
  if (origin !== location.origin) return null;
  return pathname.replace(/\/+$/, '') || '/';
}

const isOrigin = (path: string | null) => path === '/' || path === '/conseils';

/**
 * Returns a function going back to the home page or listing the visitor came from, null if neither.
 * Going through the history, rather than following a link, lets the browser restore the scroll position.
 * Articles read in between ("À lire aussi") are skipped.
 */
export function findAdviceOrigin(): (() => void) | null {
  const navigation = (window as unknown as { navigation?: NavigationLike }).navigation;

  if (!navigation?.currentEntry) {
    return history.length > 1 && isOrigin(pathOf(document.referrer)) ? () => history.back() : null;
  }

  const entries = navigation.entries();
  for (let i = navigation.currentEntry.index - 1; i >= 0; i--) {
    const { key, url } = entries[i];
    const path = pathOf(url);
    if (isOrigin(path)) return () => navigation.traverseTo(key);
    if (!path?.startsWith('/conseils/')) return null;
  }
  return null;
}
