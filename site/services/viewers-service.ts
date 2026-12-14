import { api } from "@/api/_api";
import {
  viewerSummaryEnvelopeSchema,
  type ViewerSummary,
} from "@/validators/viewers-validator";

export async function recordView(): Promise<ViewerSummary> {
  const response = await api.post("/api/v1/viewers");
  return viewerSummaryEnvelopeSchema.parse(response.data).data;
}

export async function fetchViewers(): Promise<ViewerSummary> {
  const response = await api.get("/api/v1/viewers");
  return viewerSummaryEnvelopeSchema.parse(response.data).data;
}
