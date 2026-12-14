import { arrayMove } from "@dnd-kit/sortable";

import type {
  PageDocument,
  PageItem,
  PageSection,
} from "@/features/pages/validators/page-validator";

export type FieldPath =
  | { scope: "section"; sectionId: string; key: string }
  | { scope: "item"; sectionId: string; itemId: string; key: string }
  | { scope: "footer"; key: string };

export type FieldValue = string | string[];

const mapSection = (
  document: PageDocument,
  sectionId: string,
  update: (section: PageSection) => PageSection,
): PageDocument => ({
  ...document,
  sections: document.sections.map((section) =>
    section.id === sectionId ? update(section) : section,
  ),
});

const mapItems = (
  document: PageDocument,
  sectionId: string,
  update: (items: PageItem[]) => PageItem[],
) =>
  mapSection(document, sectionId, (section) => ({
    ...section,
    items: update(section.items),
  }));

export function setField(
  document: PageDocument,
  path: FieldPath,
  value: FieldValue,
): PageDocument {
  if (path.scope === "footer") {
    return {
      ...document,
      footer: { ...document.footer, [path.key]: String(value) },
    };
  }
  if (path.scope === "section") {
    return mapSection(document, path.sectionId, (section) => ({
      ...section,
      fields: { ...section.fields, [path.key]: String(value) },
    }));
  }
  return mapItems(document, path.sectionId, (items) =>
    items.map((item) =>
      item.id === path.itemId
        ? { ...item, fields: { ...item.fields, [path.key]: value } }
        : item,
    ),
  );
}

export function moveSection(
  document: PageDocument,
  activeId: string,
  overId: string,
): PageDocument {
  const from = document.sections.findIndex((s) => s.id === activeId);
  const to = document.sections.findIndex((s) => s.id === overId);
  if (from < 0 || to < 0 || from === to) return document;
  return { ...document, sections: arrayMove(document.sections, from, to) };
}

export function moveItem(
  document: PageDocument,
  sectionId: string,
  activeId: string,
  overId: string,
): PageDocument {
  return mapItems(document, sectionId, (items) => {
    const from = items.findIndex((item) => item.id === activeId);
    const to = items.findIndex((item) => item.id === overId);
    return from < 0 || to < 0 || from === to
      ? items
      : arrayMove(items, from, to);
  });
}

export const setColumns = (
  document: PageDocument,
  sectionId: string,
  columns: number,
) => mapSection(document, sectionId, (section) => ({ ...section, columns }));

export const addItem = (
  document: PageDocument,
  sectionId: string,
  item: PageItem,
) => mapItems(document, sectionId, (items) => [...items, item]);

export const replaceItem = (
  document: PageDocument,
  sectionId: string,
  item: PageItem,
) =>
  mapItems(document, sectionId, (items) =>
    items.map((existing) => (existing.id === item.id ? item : existing)),
  );

export const mapItem = (
  document: PageDocument,
  sectionId: string,
  itemId: string,
  update: (item: PageItem) => PageItem,
) =>
  mapItems(document, sectionId, (items) =>
    items.map((item) => (item.id === itemId ? update(item) : item)),
  );

export const removeItem = (
  document: PageDocument,
  sectionId: string,
  itemId: string,
) =>
  mapItems(document, sectionId, (items) =>
    items.filter((item) => item.id !== itemId),
  );

export const textOf = (value: FieldValue | undefined): string =>
  Array.isArray(value) ? value.join(", ") : (value ?? "");

export const listOf = (value: FieldValue | undefined): string[] =>
  Array.isArray(value) ? value : value ? [value] : [];

/** Props for an EditableText bound to a section field. */
export const sectionField = (section: PageSection, key: string) => ({
  path: { scope: "section", sectionId: section.id, key } as FieldPath,
  value: section.fields[key],
});

/** Props for an EditableText bound to a card field. */
export const itemField = (sectionId: string, item: PageItem, key: string) => ({
  path: { scope: "item", sectionId, itemId: item.id, key } as FieldPath,
  value: item.fields[key],
});
