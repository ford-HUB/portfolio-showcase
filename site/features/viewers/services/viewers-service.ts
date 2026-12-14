import { api } from "@/api/_api";
import {
  viewerSummaryEnvelopeSchema,
  type ViewerSummary,
} from "@/features/viewers/validators/viewers-validator";

/** Counts this visitor (once per IP + browser on the server) and returns the summary. */
export async function recordView(): Promise<ViewerSummary> {
  const response = await api.post("/api/v1/viewers");
  return viewerSummaryEnvelopeSchema.parse(response.data).data;
}

export async function fetchViewers(): Promise<ViewerSummary> {
  const response = await api.get("/api/v1/viewers");
  return viewerSummaryEnvelopeSchema.parse(response.data).data;
}
