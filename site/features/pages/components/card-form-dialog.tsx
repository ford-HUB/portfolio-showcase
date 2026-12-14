"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Ban } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { slugify } from "@/features/pages/data/default-documents";
import {
  accents,
  logos,
  screenshots,
} from "@/features/pages/data/page-assets";
import {
  sectionSpecs,
  type FieldSpec,
} from "@/features/pages/data/section-specs";
import { useEditorStore } from "@/features/pages/store/page-editor-store";
import {
  HREF_PATTERN,
  type PageItem,
  type PageLink,
  type PageSection,
} from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

import { useEditor, type CardFormTarget } from "./editor-context";
import { IconGrid } from "./icon-picker";

type CardFormDialogProps = {
  target: CardFormTarget | null;
  sections: PageSection[];
  onClose: () => void;
};

export function CardFormDialog({ target, sections, onClose }: CardFormDialogProps) {
  const section = target
    ? sections.find((candidate) => candidate.id === target.sectionId)
    : undefined;

  return (
    <Dialog open={Boolean(target && section)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent data-no-drag="" className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        {target && section ? (
          <CardForm
            key={target.item?.id ?? "new"}
            section={section}
            item={target.item}
            onDone={onClose}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

const withoutKey = (record: Record<string, string>, key: string) =>
  Object.fromEntries(Object.entries(record).filter(([entry]) => entry !== key));

const linesOf = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const toFormValue = (value: PageItem["fields"][string] | undefined) =>
  Array.isArray(value) ? value.join("\n") : (value ?? "");

const linksToText = (links: PageLink[] | undefined) =>
  (links ?? []).map((link) => `${link.label} | ${link.href}`).join("\n");

function parseLinks(text: string): PageLink[] | string {
  const links: PageLink[] = [];
  for (const line of linesOf(text)) {
    const [label = "", href = ""] = line.split("|").map((part) => part.trim());
    if (!label) return `Each link needs a label: "${line}"`;
    if (label.length > 40) return `Link label is too long: "${label}"`;
    if (!HREF_PATTERN.test(href)) return `Not a valid link URL: "${href}"`;
    links.push({ label, href });
  }
  return links.length > 6 ? "Up to 6 links per card." : links;
}

function CardForm({
  section,
  item,
  onDone,
}: {
  section: PageSection;
  item: PageItem | null;
  onDone: () => void;
}) {
  const { slug } = useEditor();
  const upsertItem = useEditorStore((state) => state.upsertItem);
  const spec = sectionSpecs[section.type];
  const noun = spec.itemNoun ?? "card";

  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      spec.itemFields.map((field) => [
        field.key,
        toFormValue(item?.fields[field.key]),
      ]),
    ),
  );
  const [icon, setIcon] = useState(item?.icon ?? "sparkles");
  const [image, setImage] = useState(item?.image);
  const [logo, setLogo] = useState(item?.logo);
  const [accent, setAccent] = useState(item?.accent ?? "neutral");
  const [linksText, setLinksText] = useState(linksToText(item?.links));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setValue = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => withoutKey(current, key));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    const fields: PageItem["fields"] = {};

    for (const field of spec.itemFields) {
      const raw = values[field.key] ?? "";
      if (field.kind === "list") {
        const list = linesOf(raw);
        if (field.required && list.length === 0) {
          nextErrors[field.key] = `Add at least one ${field.label.toLowerCase()} entry`;
        }
        fields[field.key] = list;
        continue;
      }
      const value = field.kind === "textarea" ? raw.trim() : raw.trim().replace(/\s+/g, " ");
      if (field.required && !value) nextErrors[field.key] = `${field.label} is required`;
      else if (field.kind === "url" && value && !HREF_PATTERN.test(value)) {
        nextErrors[field.key] = "Use a /path, #anchor or https:// URL";
      }
      fields[field.key] = value;
    }

    let links: PageLink[] | undefined;
    if (spec.media.links) {
      const parsed = parseLinks(linksText);
      if (typeof parsed === "string") nextErrors.links = parsed;
      else links = parsed;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const titleField = spec.itemFields[0]?.key ?? "name";
    const existingIds = new Set(section.items.map((entry) => entry.id));
    let id = item?.id ?? slugify(String(fields[titleField] ?? noun));
    if (!item) {
      const base = id.slice(0, 56);
      for (let n = 2; existingIds.has(id); n += 1) id = `${base}-${n}`;
    }

    upsertItem(slug, section.id, {
      id,
      icon,
      ...(spec.media.image && image ? { image } : {}),
      ...(spec.media.logo && logo ? { logo } : {}),
      ...(spec.media.accent ? { accent } : {}),
      fields,
      ...(links ? { links } : {}),
    });
    onDone();
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <DialogHeader>
        <DialogTitle className="text-sm">
          {item ? `Edit ${noun}` : `Add a ${noun}`}
        </DialogTitle>
        <DialogDescription className="text-[11px]">
          {spec.label} · fields marked * are required. Changes stay a draft until
          you press Save.
        </DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {spec.itemFields.map((field) => (
          <FormField
            key={field.key}
            field={field}
            value={values[field.key] ?? ""}
            error={errors[field.key]}
            onChange={(value) => setValue(field.key, value)}
          />
        ))}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label className="text-[12px]">Icon</Label>
        <IconGrid value={icon} onSelect={setIcon} />
      </div>

      {spec.media.image ? (
        <AssetPicker
          label="Screenshot"
          assets={screenshots}
          value={image}
          onChange={setImage}
          wide
        />
      ) : null}
      {spec.media.logo ? (
        <AssetPicker label="Logo" assets={logos} value={logo} onChange={setLogo} />
      ) : null}
      {spec.media.accent ? (
        <div className="flex flex-col gap-1.5">
          <Label className="text-[12px]">Accent (shown when there is no screenshot)</Label>
          <div className="flex flex-wrap gap-1">
            {Object.entries(accents).map(([key, className]) => (
              <button
                key={key}
                type="button"
                title={key}
                aria-label={key}
                aria-pressed={accent === key}
                onClick={() => setAccent(key)}
                className={cn(
                  "size-6 rounded-md bg-linear-to-br ring-1 ring-border",
                  className,
                  accent === key && "ring-2 ring-primary",
                )}
              />
            ))}
          </div>
        </div>
      ) : null}
      {spec.media.links ? (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="card-links" className="text-[12px]">
            Links
          </Label>
          <Textarea
            id="card-links"
            value={linksText}
            rows={3}
            placeholder={"View project | https://example.com\nSource |"}
            aria-invalid={errors.links ? true : undefined}
            onChange={(event) => {
              setLinksText(event.target.value);
              setErrors((current) => withoutKey(current, "links"));
            }}
            className="font-mono text-[12px] md:text-[12px]"
          />
          <p className={cn("text-[11px]", errors.links ? "text-destructive" : "text-muted-foreground")}>
            {errors.links ??
              "One per line as “Label | URL”. Leave the URL empty to show a locked, request-access link."}
          </p>
        </div>
      ) : null}

      <DialogFooter>
        <Button type="button" variant="ghost" size="sm" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" size="sm">
          {item ? "Update" : `Add ${noun}`}
        </Button>
      </DialogFooter>
    </form>
  );
}

function FormField({
  field,
  value,
  error,
  onChange,
}: {
  field: FieldSpec;
  value: string;
  error: string | undefined;
  onChange: (value: string) => void;
}) {
  const id = `card-field-${field.key}`;
  const wide = field.kind === "textarea" || field.kind === "list";
  const describedBy = `${id}-note`;
  return (
    <div className={cn("flex flex-col gap-1.5", wide && "sm:col-span-2")}>
      <Label htmlFor={id} className="text-[12px]">
        {field.label}
        {field.required ? <span className="text-destructive">*</span> : null}
      </Label>
      {wide ? (
        <Textarea
          id={id}
          value={value}
          rows={field.kind === "list" ? 3 : 4}
          placeholder={field.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
          className="text-[13px] md:text-[13px]"
        />
      ) : (
        <Input
          id={id}
          value={value}
          placeholder={field.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
          className="text-[13px] md:text-[13px]"
        />
      )}
      {error || field.hint ? (
        <p
          id={describedBy}
          className={cn("text-[11px]", error ? "text-destructive" : "text-muted-foreground")}
        >
          {error ?? field.hint}
        </p>
      ) : null}
    </div>
  );
}

function AssetPicker({
  label,
  assets,
  value,
  onChange,
  wide = false,
}: {
  label: string;
  assets: typeof screenshots;
  value: string | undefined;
  onChange: (key: string | undefined) => void;
  wide?: boolean;
}) {
  const tile = cn(
    "relative flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted ring-1 ring-border",
    wide ? "aspect-16/10 w-16" : "size-10",
  );
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-[12px]">{label}</Label>
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          aria-label={`No ${label.toLowerCase()}`}
          aria-pressed={!value}
          onClick={() => onChange(undefined)}
          className={cn(tile, !value && "ring-2 ring-primary")}
        >
          <Ban className="size-3.5 text-muted-foreground" />
        </button>
        {Object.entries(assets).map(([key, asset]) => (
          <button
            key={key}
            type="button"
            title={key}
            aria-label={key}
            aria-pressed={value === key}
            onClick={() => onChange(key)}
            className={cn(tile, value === key && "ring-2 ring-primary")}
          >
            <Image
              src={asset}
              alt=""
              fill
              sizes="64px"
              draggable={false}
              className={wide ? "object-cover object-top" : "object-contain p-1"}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
