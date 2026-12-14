export const MEDIA_CONTENT_TYPES = [
  'image/webp',
  'image/jpeg',
  'image/png',
] as const;
export type MediaContentType = (typeof MEDIA_CONTENT_TYPES)[number];

/** The editor resizes photos in the browser, so a real upload is far below this. */
export const MAX_MEDIA_BYTES = 600 * 1024;
