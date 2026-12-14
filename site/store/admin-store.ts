import { isAxiosError } from "axios";
import { create } from "zustand";

import { apiBaseUrl } from "@/api/_api";
import * as adminService from "@/services/admin-service";
import { apiErrorSchema } from "@/validators/admin-validator";

const TOKEN_KEY = "portfolio-admin-session";

type AdminState = {
  token: string | null;
  expiresAt: Date | null;
  /** True once token checked. */
  initialized: boolean;
  submitting: boolean;
  error: string | null;
  restore: () => Promise<void>;
  signIn: (passcode: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  clearError: () => void;
};

function errorMessage(error: unknown): string {
  if (!apiBaseUrl) return "The admin API isn't configured.";
  if (isAxiosError(error)) {
    const body = apiErrorSchema.safeParse(error.response?.data);
    if (body.success) return body.data.message;
    if (!error.response) return "Can't reach the server. Try again shortly.";
  }
  return "Something went wrong. Try again.";
}

/** Sync check, no round trip. */
export const hasStoredAdminSession = () =>
  typeof sessionStorage !== "undefined" &&
  sessionStorage.getItem(TOKEN_KEY) !== null;

export const useAdminStore = create<AdminState>((set, get) => ({
  token: null,
  expiresAt: null,
  initialized: false,
  submitting: false,
  error: null,

  restore: async () => {
    if (get().initialized) return;
    const token = sessionStorage.getItem(TOKEN_KEY);
    if (!token || !apiBaseUrl) {
      set({ initialized: true });
      return;
    }
    try {
      const expiresAt = await adminService.fetchSession(token);
      set({ token, expiresAt, initialized: true });
    } catch (error) {
      // Only 401 ends the session.
      if (isAxiosError(error) && error.response?.status === 401) {
        sessionStorage.removeItem(TOKEN_KEY);
      }
      set({ initialized: true });
    }
  },

  signIn: async (passcode) => {
    set({ submitting: true, error: null });
    try {
      if (!apiBaseUrl) throw new Error("API unset");
      const session = await adminService.signIn(passcode);
      sessionStorage.setItem(TOKEN_KEY, session.token);
      set({ token: session.token, expiresAt: session.expiresAt, initialized: true });
      return true;
    } catch (error) {
      set({ error: errorMessage(error) });
      return false;
    } finally {
      set({ submitting: false });
    }
  },

  signOut: async () => {
    const { token } = get();
    sessionStorage.removeItem(TOKEN_KEY);
    set({ token: null, expiresAt: null, error: null });
    if (token) await adminService.signOut(token).catch(() => undefined);
  },

  clearError: () => set({ error: null }),
}));
