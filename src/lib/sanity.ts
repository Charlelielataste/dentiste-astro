/**
 * Client Sanity, utilisé au build (le site est statique).
 * Sans SANITY_PROJECT_ID, `sanity` vaut null et le site utilise les données locales de src/data/content.ts.
 */
import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

const projectId = import.meta.env.SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.SANITY_DATASET as string | undefined) || 'production';

export const sanity = projectId
  ? createClient({ projectId, dataset, apiVersion: '2026-12-01', useCdn: false })
  : null;

const builder = sanity ? createImageUrlBuilder(sanity) : null;

/** Portrait recadré en 4:5 (respecte le point focal choisi dans le Studio). */
export const portraitUrl = (image: unknown, width = 800) =>
  builder
    ? builder
        .image(image as Parameters<typeof builder.image>[0])
        .width(width)
        .height(Math.round(width * 1.25))
        .fit('crop')
        .auto('format')
        .url()
    : null;

/** Image recadrée au format carré (respecte le point focal choisi dans le Studio). */
export const squareUrl = (image: unknown, width = 1200) =>
  builder
    ? builder
        .image(image as Parameters<typeof builder.image>[0])
        .width(width)
        .height(width)
        .fit('crop')
        .auto('format')
        .url()
    : null;
