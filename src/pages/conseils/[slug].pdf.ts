/**
 * Advice PDFs, downloaded from Sanity at build and served by the host as /conseils/<slug>.pdf
 * (no dependency on the Sanity CDN and its bandwidth quota, and the "download" attribute works same-origin).
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getAdvicePdfSources } from '../../lib/content';

export const getStaticPaths = (async () =>
  (await getAdvicePdfSources()).map(({ slug, sourceUrl }) => ({ params: { slug }, props: { sourceUrl } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const response = await fetch(props.sourceUrl as string);
  if (!response.ok) throw new Error(`Advice PDF download failed (${response.status}): ${props.sourceUrl}`);
  return new Response(await response.arrayBuffer(), { headers: { 'Content-Type': 'application/pdf' } });
};
