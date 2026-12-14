import { z } from "zod";

export const PAGE_SLUGS = ["home", "projects"] as const;
export type PageSlug = (typeof PAGE_SLUGS)[number];

export const SECTION_TYPES = [
  "hero",
  "divider",
  "gallery",
  "experience",
  "skills",
  "contact",
  "page-header",
  "project-list",
  "earlier-work",
] as const;
export type SectionType = (typeof SECTION_TYPES)[number];

export const ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
/** Mirrors the server: relative paths, anchors and http(s) only. */
export const HREF_PATTERN = /^(?:$|\/(?!\/)|#|https?:\/\/)/i;

const text = z.string().max(5000);

export const pageLinkSchema = z.object({
  label: z.string().max(40),
  href: z.string().max(500).regex(HREF_PATTERN),
});

export const pageItemSchema = z.object({
  id: z.string().regex(ID_PATTERN),
  icon: z.string().max(64).optional(),
  image: z.string().max(64).optional(),
  logo: z.string().max(64).optional(),
  accent: z.string().max(64).optional(),
  fields: z.record(z.string(), z.union([text, z.array(text).max(50)])),
  links: z.array(pageLinkSchema).max(6).optional(),
});

export const pageSectionSchema = z.object({
  id: z.string().regex(ID_PATTERN),
  type: z.enum(SECTION_TYPES),
  columns: z.number().int().min(1).max(4).optional(),
  fields: z.record(z.string(), text),
  items: z.array(pageItemSchema).max(100),
});

export const pageDocumentSchema = z.object({
  version: z.literal(1),
  sections: z.array(pageSectionSchema).max(40),
  footer: z.record(z.string(), text),
});

const pageLayoutSchema = z.object({
  slug: z.enum(PAGE_SLUGS),
  document: pageDocumentSchema,
  updatedAt: z.coerce.date(),
});

export const pageLayoutEnvelopeSchema = z.object({
  ok: z.literal(true),
  data: pageLayoutSchema,
});

/** The public read: data is null until the page is first saved. */
export const optionalPageLayoutEnvelopeSchema = z.object({
  ok: z.literal(true),
  data: pageLayoutSchema.nullable(),
});

export type PageLink = z.infer<typeof pageLinkSchema>;
export type PageItem = z.infer<typeof pageItemSchema>;
export type PageSection = z.infer<typeof pageSectionSchema>;
export type PageDocument = z.infer<typeof pageDocumentSchema>;
export type PageLayout = z.infer<typeof pageLayoutSchema>;
