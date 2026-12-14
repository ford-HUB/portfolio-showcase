"use client";

import { createContext, useContext } from "react";

import type {
  PageItem,
  PageSlug,
} from "@/features/pages/validators/page-validator";

export type CardFormTarget = { sectionId: string; item: PageItem | null };

type EditorContextValue = {
  slug: PageSlug;
  editing: boolean;
  openCardForm: (target: CardFormTarget) => void;
};

export const EditorContext = createContext<EditorContextValue>({
  slug: "home",
  editing: false,
  openCardForm: () => undefined,
});

export const useEditor = () => useContext(EditorContext);

export const sectionDragId = (sectionId: string) => `section:${sectionId}`;
export const itemDragId = (sectionId: string, itemId: string) =>
  `item:${sectionId}:${itemId}`;

export type DragData =
  | { kind: "section"; sectionId: string }
  | {
      kind: "item";
      sectionId: string;
      itemId: string;
      /** Items only swap within one group; cards leave it unset. */
      group?: string;
    };
