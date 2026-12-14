import { api } from "@/api/_api";
import {
  optionalPageLayoutEnvelopeSchema,
  pageLayoutEnvelopeSchema,
  type PageDocument,
  type PageLayout,
  type PageSlug,
} from "@/features/pages/validators/page-validator";

const bearer = (token: string) => ({
  headers: { Authorization: `Bearer ${token}` },
});

/** The saved layout, or null when the page has never been saved. */
export async function fetchPageLayout(
  slug: PageSlug,
): Promise<PageLayout | null> {
  const response = await api.get(`/api/v1/pages/${slug}`, {
    headers: { "Cache-Control": "no-cache" },
  });
  return optionalPageLayoutEnvelopeSchema.parse(response.data).data;
}

export async function savePageLayout(
  slug: PageSlug,
  document: PageDocument,
  token: string,
): Promise<PageLayout> {
  const response = await api.put(
    `/api/v1/admin/pages/${slug}`,
    document,
    bearer(token),
  );
  return pageLayoutEnvelopeSchema.parse(response.data).data;
}

export async function resetPageLayout(
  slug: PageSlug,
  token: string,
): Promise<void> {
  await api.delete(`/api/v1/admin/pages/${slug}`, bearer(token));
}
