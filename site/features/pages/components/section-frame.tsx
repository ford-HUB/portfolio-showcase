"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Plus } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { sectionSpecs } from "@/features/pages/data/section-specs";
import { useEditorStore } from "@/features/pages/store/page-editor-store";
import type { PageSection } from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

import { sectionDragId, useEditor, type DragData } from "./editor-context";

const COLUMN_CHOICES = [1, 2, 3, 4];

const plural = (noun: string) =>
  noun.endsWith("y") ? `${noun.slice(0, -1)}ies` : `${noun}s`;

export function SectionFrame({
  section,
  children,
}: {
  section: PageSection;
  children: ReactNode;
}) {
  const { editing } = useEditor();
  if (!editing) return children;
  return <SortableSection section={section}>{children}</SortableSection>;
}

function SortableSection({
  section,
  children,
}: {
  section: PageSection;
  children: ReactNode;
}) {
  const data: DragData = { kind: "section", sectionId: section.id };
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: sectionDragId(section.id), data });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      {...attributes}
      {...listeners}
      aria-roledescription="draggable section"
      className={cn(
        "group/section relative -mx-3 rounded-2xl px-3 pt-6 pb-3 outline-1 outline-transparent outline-dashed transition-[outline-color] hover:outline-border",
        isDragging && "z-40 cursor-grabbing bg-background shadow-2xl outline-primary/50",
      )}
    >
      <SectionToolbar section={section} />
      {children}
    </div>
  );
}

function SectionToolbar({ section }: { section: PageSection }) {
  const { slug, openCardForm } = useEditor();
  const setColumns = useEditorStore((state) => state.setColumns);
  const spec = sectionSpecs[section.type];
  const columns = section.columns ?? spec.defaultColumns ?? 1;
  const count = section.items.length;

  return (
    <div className="absolute top-0 left-3 z-20 flex -translate-y-1/2 items-center gap-1 rounded-lg bg-background py-0.5 pr-0.5 pl-1 text-[11px] text-muted-foreground shadow-sm ring-1 ring-border">
      <GripVertical className="size-3.5" aria-hidden />
      <span className="font-medium text-foreground">{spec.label}</span>
      {spec.itemNoun ? (
        <span className="tabular-nums">
          · {count} {count === 1 ? spec.itemNoun : plural(spec.itemNoun)}
        </span>
      ) : null}
      {spec.layout === "grid" ? (
        <span
          data-no-drag=""
          role="group"
          aria-label="Columns"
          className="ml-1 flex items-center gap-0.5 border-l border-border pl-1.5"
        >
          <span>cols</span>
          {COLUMN_CHOICES.map((choice) => (
            <Button
              key={choice}
              size="icon-xs"
              variant={choice === columns ? "default" : "ghost"}
              aria-pressed={choice === columns}
              className="size-5 text-[10px] tabular-nums"
              onClick={() => setColumns(slug, section.id, choice)}
            >
              {choice}
            </Button>
          ))}
        </span>
      ) : null}
      {spec.itemNoun ? (
        <Button
          data-no-drag=""
          size="xs"
          variant="ghost"
          className="ml-0.5 h-5 px-1.5 text-[11px]"
          onClick={() => openCardForm({ sectionId: section.id, item: null })}
        >
          <Plus data-icon="inline-start" />
          Add {spec.itemNoun}
        </Button>
      ) : null}
    </div>
  );
}
