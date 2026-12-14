import { create } from "zustand";

import { apiBaseUrl } from "@/api/_api";
import {
  fetchViewers,
  recordView,
} from "@/features/viewers/services/viewers-service";
import type { ViewerSummary } from "@/features/viewers/validators/viewers-validator";

type ViewersState = {
  summary: ViewerSummary | null;
  recorded: boolean;
  /** Records this visit once per page load; later calls only refresh. */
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
      // The counter is decoration: if the API is down, it stays hidden.
    }
  },

  refresh: async () => {
    if (!apiBaseUrl) return;
    try {
      set({ summary: await fetchViewers() });
    } catch {
      // Keep the last good summary.
    }
  },
}));
