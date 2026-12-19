export type Video =
  | { kind: 'embed'; provider: string; src: string }
  | { kind: 'file'; src: string }
  | { kind: 'link'; src: string };

/**
 * Turns the link pasted by an editor into something playable.
 * Unknown hosts fall back to a plain link; anything that is not an http(s) URL returns null.
 */
export function parseVideoUrl(value: string | null | undefined): Video | null {
  let url: URL;
  try {
    url = new URL(value?.trim() ?? '');
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol)) return null;

  const host = url.hostname.replace(/^(www|m)\./, '');
  const path = url.pathname.split('/').filter(Boolean);

  if (['youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(host)) {
    const id =
      host === 'youtu.be'
        ? path[0]
        : (url.searchParams.get('v') ?? (['embed', 'shorts', 'live'].includes(path[0]) ? path[1] : undefined));
    if (id && /^[\w-]{11}$/.test(id)) {
      return { kind: 'embed', provider: 'YouTube', src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` };
    }
  }

  if (['vimeo.com', 'player.vimeo.com'].includes(host)) {
    const index = path.findIndex((part) => /^\d+$/.test(part));
    if (index >= 0) {
      // Unlisted videos need their hash: vimeo.com/<id>/<hash> or ?h=<hash>
      const hash = url.searchParams.get('h') ?? path[index + 1];
      const params = new URLSearchParams({ autoplay: '1', dnt: '1' });
      if (hash && /^[\da-f]+$/i.test(hash)) params.set('h', hash);
      return { kind: 'embed', provider: 'Vimeo', src: `https://player.vimeo.com/video/${path[index]}?${params}` };
    }
  }

  if (['dailymotion.com', 'dai.ly'].includes(host)) {
    const id = host === 'dai.ly' ? path[0] : path[path.indexOf('video') + 1];
    if (id && path.length > (host === 'dai.ly' ? 0 : 1) && /^[a-z\d]+$/i.test(id)) {
      return { kind: 'embed', provider: 'Dailymotion', src: `https://geo.dailymotion.com/player.html?video=${id}` };
    }
  }

  if (/\.(mp4|webm|ogv)$/i.test(url.pathname)) return { kind: 'file', src: url.href };
  return { kind: 'link', src: url.href };
}
