import type { SectionType } from "@/features/pages/validators/page-validator";

export type FieldKind = "text" | "textarea" | "list" | "url";

export type FieldSpec = {
  key: string;
  label: string;
  kind: FieldKind;
  required: boolean;
  placeholder?: string;
  /** Shown under the field in the card form. */
  hint?: string;
};

export type SectionSpec = {
  label: string;
  /** What one item is called in the UI; null when the section has no cards. */
  itemNoun: string | null;
  layout: "grid" | "list" | "none";
  defaultColumns?: number;
  itemFields: FieldSpec[];
  /** Visual extras a card of this section can carry. */
  media: { image: boolean; logo: boolean; accent: boolean; links: boolean };
};

const noMedia = { image: false, logo: false, accent: false, links: false };

export const sectionSpecs: Record<SectionType, SectionSpec> = {
  hero: {
    label: "Hero",
    itemNoun: null,
    layout: "none",
    itemFields: [],
    media: noMedia,
  },
  divider: {
    label: "Divider",
    itemNoun: null,
    layout: "none",
    itemFields: [],
    media: noMedia,
  },
  gallery: {
    label: "Work gallery",
    itemNoun: "tile",
    layout: "grid",
    defaultColumns: 3,
    itemFields: [
      { key: "name", label: "Name", kind: "text", required: true },
      {
        key: "type",
        label: "Type",
        kind: "text",
        required: true,
        placeholder: "Tourism marketplace",
      },
      {
        key: "caption",
        label: "Caption",
        kind: "text",
        required: true,
        placeholder: "Live · Solo",
      },
      {
        key: "href",
        label: "Link",
        kind: "url",
        required: true,
        placeholder: "/projects#my-project",
        hint: "A path on this site, an #anchor, or an https:// URL.",
      },
    ],
    media: { image: true, logo: true, accent: true, links: false },
  },
  experience: {
    label: "Experience",
    itemNoun: "role",
    layout: "list",
    itemFields: [
      { key: "role", label: "Role", kind: "text", required: true },
      { key: "org", label: "Organisation", kind: "text", required: true },
      { key: "summary", label: "Summary", kind: "text", required: true },
      {
        key: "period",
        label: "Period",
        kind: "text",
        required: true,
        placeholder: "Jun 2026 — Present",
      },
      {
        key: "bullets",
        label: "Highlights",
        kind: "list",
        required: false,
        hint: "One per line. Wrap words in **double asterisks** to bold them.",
      },
      {
        key: "stack",
        label: "Stack",
        kind: "list",
        required: false,
        hint: "One per line.",
      },
    ],
    media: noMedia,
  },
  skills: {
    label: "Stack",
    itemNoun: "group",
    layout: "grid",
    defaultColumns: 2,
    itemFields: [
      { key: "label", label: "Label", kind: "text", required: true },
      {
        key: "items",
        label: "Skills",
        kind: "list",
        required: true,
        hint: "One per line.",
      },
    ],
    media: noMedia,
  },
  contact: {
    label: "Contact",
    itemNoun: null,
    layout: "none",
    itemFields: [],
    media: noMedia,
  },
  "page-header": {
    label: "Page header",
    itemNoun: null,
    layout: "none",
    itemFields: [],
    media: noMedia,
  },
  "project-list": {
    label: "Projects",
    itemNoun: "project",
    layout: "grid",
    defaultColumns: 1,
    itemFields: [
      { key: "name", label: "Name", kind: "text", required: true },
      { key: "type", label: "Type", kind: "text", required: true },
      { key: "tagline", label: "Tagline", kind: "text", required: true },
      {
        key: "description",
        label: "Description",
        kind: "textarea",
        required: true,
      },
      {
        key: "status",
        label: "Status",
        kind: "text",
        required: true,
        placeholder: "Live",
      },
      {
        key: "role",
        label: "Your role",
        kind: "text",
        required: true,
        placeholder: "Solo",
      },
      {
        key: "period",
        label: "Period",
        kind: "text",
        required: true,
        placeholder: "May 2026 — Present",
      },
      {
        key: "highlights",
        label: "Highlights",
        kind: "list",
        required: false,
        hint: "One per line.",
      },
      {
        key: "stack",
        label: "Stack",
        kind: "list",
        required: true,
        hint: "One per line.",
      },
      { key: "note", label: "Note", kind: "text", required: false },
    ],
    media: { image: true, logo: true, accent: true, links: true },
  },
  "earlier-work": {
    label: "Freelance",
    itemNoun: "project",
    layout: "grid",
    defaultColumns: 3,
    itemFields: [
      { key: "name", label: "Name", kind: "text", required: true },
      { key: "type", label: "Type", kind: "text", required: true },
      { key: "summary", label: "Summary", kind: "text", required: true },
      { key: "stack", label: "Stack", kind: "text", required: true },
      {
        key: "origin",
        label: "Origin",
        kind: "text",
        required: false,
        placeholder: "Freelance",
      },
    ],
    media: { image: true, logo: true, accent: true, links: false },
  },
};
