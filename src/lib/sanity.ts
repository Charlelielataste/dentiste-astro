/**
 * Sanity client, used at build time (the site is static).
 * Without SANITY_PROJECT_ID, `sanity` is null and the site uses the local data from src/data/content.ts.
 */
import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

const projectId = import.meta.env.SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.SANITY_DATASET as string | undefined) || 'production';

export const sanity = projectId
  ? createClient({ projectId, dataset, apiVersion: '2026-12-01', useCdn: false })
  : null;

const builder = sanity ? createImageUrlBuilder(sanity) : null;

/** Portrait cropped to 4:5 (respects the hotspot chosen in the Studio). */
export const portraitUrl = (image: unknown, width = 800) =>
  builder
    ? builder
        .image(image as Parameters<typeof builder.image>[0])
        .width(width)
        .height(Math.round(width * 1.25))
        .fit('crop')
        .url()
    : null;

/** Landscape image cropped to 4:3 (respects the hotspot chosen in the Studio). */
export const landscapeUrl = (image: unknown, width = 1600) =>
  builder
    ? builder
        .image(image as Parameters<typeof builder.image>[0])
        .width(width)
        .height(Math.round(width * 0.75))
        .fit('crop')
        .url()
    : null;

/** Image cropped to a square (respects the hotspot chosen in the Studio). */
export const squareUrl = (image: unknown, width = 1200) =>
  builder
    ? builder
        .image(image as Parameters<typeof builder.image>[0])
        .width(width)
        .height(width)
        .fit('crop')
        .url()
    : null;
