import { apiBaseUrl } from "@/api/_api";
import { defaultDocuments } from "@/features/pages/data/default-documents";
import { normalizeDocument } from "@/features/pages/data/hero-parts";
import {
  optionalPageLayoutEnvelopeSchema,
  type PageDocument,
  type PageSlug,
} from "@/features/pages/validators/page-validator";

export const PAGE_REVALIDATE_SECONDS = 30;

/** Server-side read for rendering. Any failure falls back to the shipped defaults. */
export async function loadPageDocument(slug: PageSlug): Promise<PageDocument> {
  if (!apiBaseUrl) return defaultDocuments[slug];
  try {
    const response = await fetch(`${apiBaseUrl}/api/v1/pages/${slug}`, {
      next: { revalidate: PAGE_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) return defaultDocuments[slug];
    const parsed = optionalPageLayoutEnvelopeSchema.safeParse(
      await response.json(),
    );
    const document = parsed.success ? parsed.data.data?.document : undefined;
    return document ? normalizeDocument(document) : defaultDocuments[slug];
  } catch {
    return defaultDocuments[slug];
  }
}
