import { api } from "@/api/_api";
import {
  adminSessionEnvelopeSchema,
  adminSessionStatusEnvelopeSchema,
  type AdminSession,
} from "@/features/admin/validators/admin-validator";

const bearer = (token: string) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export async function signIn(passcode: string): Promise<AdminSession> {
  const response = await api.post("/api/v1/admin/session", { passcode });
  return adminSessionEnvelopeSchema.parse(response.data).data;
}

/** Confirms a stored token is still live on the server. */
export async function fetchSession(token: string): Promise<Date> {
  const response = await api.get("/api/v1/admin/session", bearer(token));
  return adminSessionStatusEnvelopeSchema.parse(response.data).data.expiresAt;
}

export async function signOut(token: string): Promise<void> {
  await api.delete("/api/v1/admin/session", bearer(token));
}
