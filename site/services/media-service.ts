import { z } from "zod";

import { api } from "@/api/_api";
import { mediaKey } from "@/features/pages/data/page-assets";
import type { PreparedImage } from "@/features/pages/lib/prepare-image";

const mediaEnvelopeSchema = z.object({
  ok: z.literal(true),
  data: z.object({ id: z.uuid(), contentType: z.string() }),
});

/** Uploads an image and returns the key a page document stores for it. */
export async function uploadImage(
  image: PreparedImage,
  token: string,
): Promise<string> {
  const response = await api.post("/api/v1/admin/media", image, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return mediaKey(mediaEnvelopeSchema.parse(response.data).data.id);
}
