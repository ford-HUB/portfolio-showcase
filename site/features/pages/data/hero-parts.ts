import type {
  PageDocument,
  PageItem,
} from "@/features/pages/validators/page-validator";

export type HeroZone = "header" | "actions";

/** Every movable piece of the hero, in its shipped order. Each one is a hero item. */
export const HERO_PARTS: readonly { id: string; zone: HeroZone }[] = [
  { id: "avatar", zone: "header" },
  { id: "intro", zone: "header" },
  { id: "primary-cta", zone: "actions" },
  { id: "secondary-cta", zone: "actions" },
  { id: "spacer", zone: "actions" },
  { id: "github", zone: "actions" },
  { id: "linkedin", zone: "actions" },
  { id: "whatsapp", zone: "actions" },
  { id: "theme", zone: "actions" },
];

export const heroZoneOf = (id: string): HeroZone | undefined =>
  HERO_PARTS.find((part) => part.id === id)?.zone;

export const defaultHeroItems = (): PageItem[] =>
  HERO_PARTS.map((part) => ({ id: part.id, fields: {} }));

/**
 * Layouts saved before the hero had movable parts carry no hero items; fill in
 * whatever is missing so every part can be dragged.
 */
export function normalizeDocument(document: PageDocument): PageDocument {
  let changed = false;
  const sections = document.sections.map((section) => {
    if (section.type !== "hero") return section;
    const seen = new Set<string>();
    const kept = section.items.filter((item) => {
      if (!heroZoneOf(item.id) || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
    const missing = HERO_PARTS.filter((part) => !seen.has(part.id)).map(
      (part): PageItem => ({ id: part.id, fields: {} }),
    );
    if (missing.length === 0 && kept.length === section.items.length) {
      return section;
    }
    changed = true;
    return { ...section, items: [...kept, ...missing] };
  });
  return changed ? { ...document, sections } : document;
}
