import { create } from "zustand";

import { apiBaseUrl } from "@/api/_api";
import {
  fetchViewers,
  recordView,
} from "@/services/viewers-service";
import type { ViewerSummary } from "@/validators/viewers-validator";

type ViewersState = {
  summary: ViewerSummary | null;
  recorded: boolean;
  /** Records once per page load. */
  record: () => Promise<void>;
  refresh: () => Promise<void>;
};

export const useViewersStore = create<ViewersState>((set, get) => ({
  summary: null,
  recorded: false,

  record: async () => {
    if (!apiBaseUrl) return;
    if (get().recorded) return get().refresh();
    set({ recorded: true });
    try {
      set({ summary: await recordView() });
    } catch {
      // Hidden when API is down.
    }
  },

  refresh: async () => {
    if (!apiBaseUrl) return;
    try {
      set({ summary: await fetchViewers() });
    } catch {
    }
  },
}));
