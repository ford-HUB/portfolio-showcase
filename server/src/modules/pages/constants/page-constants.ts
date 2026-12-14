export const PAGE_SLUGS = ['home', 'projects'] as const;
export type PageSlug = (typeof PAGE_SLUGS)[number];

export const SECTION_TYPES = [
  'hero',
  'divider',
  'gallery',
  'experience',
  'skills',
  'contact',
  'page-header',
  'project-list',
  'earlier-work',
] as const;

export const DOCUMENT_VERSION = 1;
export const MAX_SECTIONS = 40;
export const MAX_ITEMS_PER_SECTION = 100;
export const MAX_LINKS_PER_ITEM = 6;
export const MAX_TEXT_LENGTH = 5000;
export const MAX_LIST_LENGTH = 50;
export const ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
/** Relative paths, in-page anchors and http(s) only: never javascript: or data:. */
export const HREF_PATTERN = /^(?:$|\/(?!\/)|#|https?:\/\/)/i;
