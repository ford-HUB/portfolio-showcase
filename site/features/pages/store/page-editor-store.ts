import { isAxiosError } from "axios";
import { create } from "zustand";

import { useAdminStore } from "@/features/admin/store/admin-store";
import { defaultDocuments } from "@/features/pages/data/default-documents";
import { normalizeDocument } from "@/features/pages/data/hero-parts";
import * as ops from "@/features/pages/lib/document-ops";
import type { FieldPath, FieldValue } from "@/features/pages/lib/document-ops";
import { prepareSquareImage } from "@/features/pages/lib/prepare-image";
import { uploadImage } from "@/features/pages/services/media-service";
import {
  fetchPageLayout,
  resetPageLayout,
  savePageLayout,
} from "@/features/pages/services/pages-service";
import type {
  PageDocument,
  PageItem,
  PageSlug,
} from "@/features/pages/validators/page-validator";

export type EditorPage = {
  draft: PageDocument;
  saved: PageDocument;
  /** False while the page still runs on the shipped defaults. */
  persisted: boolean;
  updatedAt: Date | null;
};

export type EditorMessage = { tone: "error" | "success"; text: string };

type EditorState = {
  pages: Partial<Record<PageSlug, EditorPage>>;
  busy: boolean;
  message: EditorMessage | null;
  load: (slug: PageSlug) => Promise<void>;
  update: (slug: PageSlug, change: (doc: PageDocument) => PageDocument) => void;
  setField: (slug: PageSlug, path: FieldPath, value: FieldValue) => void;
  moveSection: (slug: PageSlug, activeId: string, overId: string) => void;
  moveItem: (
    slug: PageSlug,
    sectionId: string,
    activeId: string,
    overId: string,
  ) => void;
  setColumns: (slug: PageSlug, sectionId: string, columns: number) => void;
  upsertItem: (slug: PageSlug, sectionId: string, item: PageItem) => void;
  removeItem: (slug: PageSlug, sectionId: string, itemId: string) => void;
  replaceImage: (
    slug: PageSlug,
    sectionId: string,
    itemId: string,
    file: File,
  ) => Promise<void>;
  discard: (slug: PageSlug) => void;
  save: (slug: PageSlug) => Promise<void>;
  reset: (slug: PageSlug) => Promise<void>;
  dismissMessage: () => void;
};

function failure(error: unknown): EditorMessage {
  if (isAxiosError(error)) {
    if (error.response?.status === 401) {
      return {
        tone: "error",
        text: "Your admin session expired. Press Ctrl+Alt+R to sign in again — your edits stay here.",
      };
    }
    const message = (error.response?.data as { message?: unknown } | undefined)
      ?.message;
    if (typeof message === "string") return { tone: "error", text: message };
    if (!error.response) {
      return { tone: "error", text: "Can't reach the server. Try again." };
    }
  }
  return { tone: "error", text: "Something went wrong. Try again." };
}

/** One fetch per page, however many components or effect runs ask for it. */
const inflight = new Set<PageSlug>();

const requireToken = () => {
  const token = useAdminStore.getState().token;
  if (!token) throw new Error("Not signed in");
  return token;
};

export const useEditorStore = create<EditorState>((set, get) => {
  const change = (
    slug: PageSlug,
    apply: (doc: PageDocument) => PageDocument,
  ) => {
    const page = get().pages[slug];
    if (!page) return;
    const draft = apply(page.draft);
    if (draft === page.draft) return;
    set({ pages: { ...get().pages, [slug]: { ...page, draft } } });
  };

  return {
    pages: {},
    busy: false,
    message: null,

    load: async (slug) => {
      if (get().pages[slug] || inflight.has(slug)) return;
      inflight.add(slug);
      try {
        const layout = await fetchPageLayout(slug);
        // Never replace a draft the admin has already started.
        if (get().pages[slug]) return;
        const document = layout
          ? normalizeDocument(layout.document)
          : defaultDocuments[slug];
        set({
          pages: {
            ...get().pages,
            [slug]: {
              draft: document,
              saved: document,
              persisted: layout !== null,
              updatedAt: layout?.updatedAt ?? null,
            },
          },
        });
      } catch (error) {
        set({ message: failure(error) });
      } finally {
        inflight.delete(slug);
      }
    },

    update: change,
    setField: (slug, path, value) =>
      change(slug, (doc) => ops.setField(doc, path, value)),
    moveSection: (slug, activeId, overId) =>
      change(slug, (doc) => ops.moveSection(doc, activeId, overId)),
    moveItem: (slug, sectionId, activeId, overId) =>
      change(slug, (doc) => ops.moveItem(doc, sectionId, activeId, overId)),
    setColumns: (slug, sectionId, columns) =>
      change(slug, (doc) => ops.setColumns(doc, sectionId, columns)),
    upsertItem: (slug, sectionId, item) =>
      change(slug, (doc) => {
        const section = doc.sections.find((s) => s.id === sectionId);
        return section?.items.some((existing) => existing.id === item.id)
          ? ops.replaceItem(doc, sectionId, item)
          : ops.addItem(doc, sectionId, item);
      }),
    removeItem: (slug, sectionId, itemId) =>
      change(slug, (doc) => ops.removeItem(doc, sectionId, itemId)),

    replaceImage: async (slug, sectionId, itemId, file) => {
      if (get().busy) return;
      set({ busy: true, message: null });
      try {
        let image;
        try {
          image = await prepareSquareImage(file);
        } catch {
          set({ message: { tone: "error", text: "That file isn't an image this browser can read." } });
          return;
        }
        const key = await uploadImage(image, requireToken());
        change(slug, (doc) =>
          ops.mapItem(doc, sectionId, itemId, (item) => ({ ...item, image: key })),
        );
        set({ message: { tone: "success", text: "Photo uploaded. Save to publish it." } });
      } catch (error) {
        set({ message: failure(error) });
      } finally {
        set({ busy: false });
      }
    },

    discard: (slug) => {
      const page = get().pages[slug];
      if (!page) return;
      set({
        pages: { ...get().pages, [slug]: { ...page, draft: page.saved } },
        message: null,
      });
    },

    save: async (slug) => {
      const page = get().pages[slug];
      if (!page || get().busy) return;
      set({ busy: true, message: null });
      try {
        const layout = await savePageLayout(slug, page.draft, requireToken());
        const saved = normalizeDocument(layout.document);
        const current = get().pages[slug] ?? page;
        set({
          pages: {
            ...get().pages,
            [slug]: {
              // Keep edits made while the request was in flight.
              draft: current.draft === page.draft ? saved : current.draft,
              saved,
              persisted: true,
              updatedAt: layout.updatedAt,
            },
          },
          message: { tone: "success", text: "Saved to the database." },
        });
      } catch (error) {
        set({ message: failure(error) });
      } finally {
        set({ busy: false });
      }
    },

    reset: async (slug) => {
      if (get().busy) return;
      set({ busy: true, message: null });
      try {
        await resetPageLayout(slug, requireToken());
        const document = defaultDocuments[slug];
        set({
          pages: {
            ...get().pages,
            [slug]: {
              draft: document,
              saved: document,
              persisted: false,
              updatedAt: null,
            },
          },
          message: { tone: "success", text: "Reset to the built-in layout." },
        });
      } catch (error) {
        set({ message: failure(error) });
      } finally {
        set({ busy: false });
      }
    },

    dismissMessage: () => set({ message: null }),
  };
});
