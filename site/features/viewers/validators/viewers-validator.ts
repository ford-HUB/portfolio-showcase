import { z } from "zod";

export const viewerSummarySchema = z.object({
  total: z.number().int().nonnegative(),
  recent: z.array(z.object({ seed: z.string().min(1) })),
});

export const viewerSummaryEnvelopeSchema = z.object({
  ok: z.literal(true),
  data: viewerSummarySchema,
});

export type ViewerSummary = z.infer<typeof viewerSummarySchema>;
