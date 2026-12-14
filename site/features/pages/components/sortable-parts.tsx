"use client";

import { rectSortingStrategy, SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { ReactNode } from "react";

import type { PageItem } from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

import { itemDragId, useEditor, type DragData } from "./editor-context";

type SortablePartsProps = {
  sectionId: string;
  /** Parts only swap with parts of the same group. */
  group: string;
  items: PageItem[];
  className?: string;
  partClassName?: (item: PageItem) => string | undefined;
  renderPart: (item: PageItem) => ReactNode;
};

/** Hold-and-drag for the small pieces of a section (buttons, icons, a photo), without card chrome. */
export function SortableParts({
  sectionId,
  group,
  items,
  className,
  partClassName,
  renderPart,
}: SortablePartsProps) {
  const { editing } = useEditor();

  if (!editing) {
    return (
      <div className={className}>
        {items.map((item) => (
          <div key={item.id} className={partClassName?.(item)}>
            {renderPart(item)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <SortableContext
      items={items.map((item) => itemDragId(sectionId, item.id))}
      strategy={rectSortingStrategy}
    >
      <div className={className}>
        {items.map((item) => (
          <SortablePart
            key={item.id}
            sectionId={sectionId}
            group={group}
            itemId={item.id}
            className={partClassName?.(item)}
          >
            {renderPart(item)}
          </SortablePart>
        ))}
      </div>
    </SortableContext>
  );
}

function SortablePart({
  sectionId,
  group,
  itemId,
  className,
  children,
}: {
  sectionId: string;
  group: string;
  itemId: string;
  className?: string;
  children: ReactNode;
}) {
  const data: DragData = { kind: "item", sectionId, itemId, group };
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: itemDragId(sectionId, itemId), data });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      {...attributes}
      {...listeners}
      aria-roledescription="draggable element"
      data-part={itemId}
      className={cn(
        className,
        "group/part relative rounded-lg outline-1 outline-offset-2 outline-transparent outline-dashed transition-[outline-color] hover:outline-primary/40",
        isDragging && "z-30 cursor-grabbing outline-primary/60",
      )}
    >
      {children}
    </div>
  );
}
