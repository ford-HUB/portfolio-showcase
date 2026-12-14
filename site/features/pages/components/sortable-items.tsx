"use client";

import {
  rectSortingStrategy,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Pencil, Trash2 } from "lucide-react";
import type { ElementType, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { useEditorStore } from "@/features/pages/store/page-editor-store";
import type {
  PageItem,
  PageSection,
} from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

import { itemDragId, useEditor, type DragData } from "./editor-context";
import { IconPicker } from "./icon-picker";

type SortableItemsProps = {
  section: PageSection;
  as?: ElementType;
  itemAs?: ElementType;
  className?: string;
  itemClassName?: string;
  layout?: "grid" | "list";
  renderItem: (item: PageItem, index: number) => ReactNode;
};

export function SortableItems({
  section,
  as: Container = "div",
  itemAs: ItemTag = "div",
  className,
  itemClassName,
  layout = "list",
  renderItem,
}: SortableItemsProps) {
  const { editing } = useEditor();

  if (!editing) {
    return (
      <Container className={className}>
        {section.items.map((item, index) => (
          <ItemTag key={item.id} className={itemClassName}>
            {renderItem(item, index)}
          </ItemTag>
        ))}
      </Container>
    );
  }

  return (
    <SortableContext
      items={section.items.map((item) => itemDragId(section.id, item.id))}
      strategy={
        layout === "grid" ? rectSortingStrategy : verticalListSortingStrategy
      }
    >
      <Container className={className}>
        {section.items.map((item, index) => (
          <SortableItem
            key={item.id}
            as={ItemTag}
            className={itemClassName}
            sectionId={section.id}
            item={item}
            index={index}
          >
            {renderItem(item, index)}
          </SortableItem>
        ))}
      </Container>
    </SortableContext>
  );
}

function SortableItem({
  as: Tag,
  className,
  sectionId,
  item,
  index,
  children,
}: {
  as: ElementType;
  className?: string;
  sectionId: string;
  item: PageItem;
  index: number;
  children: ReactNode;
}) {
  const { slug, openCardForm } = useEditor();
  const upsertItem = useEditorStore((state) => state.upsertItem);
  const removeItem = useEditorStore((state) => state.removeItem);
  const data: DragData = { kind: "item", sectionId, itemId: item.id };
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: itemDragId(sectionId, item.id), data });

  return (
    <Tag
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      {...attributes}
      {...listeners}
      aria-roledescription="draggable card"
      className={cn(
        className,
        "group/item relative rounded-xl outline-1 outline-offset-4 outline-transparent outline-dashed transition-[outline-color] hover:outline-primary/30",
        isDragging && "z-30 cursor-grabbing opacity-90 shadow-xl outline-primary/60",
      )}
    >
      <span
        data-no-drag=""
        className="pointer-events-none absolute -top-2.5 -left-2.5 z-20 rounded-full bg-primary px-1.5 font-mono text-[10px] leading-4 text-primary-foreground tabular-nums shadow-sm"
      >
        #{index + 1}
      </span>
      <div
        data-no-drag=""
        className="absolute -top-3 -right-2 z-20 flex items-center gap-0.5 rounded-lg bg-background p-0.5 opacity-0 shadow-sm ring-1 ring-border transition-opacity group-hover/item:opacity-100 focus-within:opacity-100"
      >
        <IconPicker
          value={item.icon}
          onChange={(icon) => upsertItem(slug, sectionId, { ...item, icon })}
        />
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="Edit card details"
          title="Edit card details"
          onClick={() => openCardForm({ sectionId, item })}
        >
          <Pencil />
        </Button>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="Delete card"
          title="Delete card"
          className="hover:text-destructive"
          onClick={() => removeItem(slug, sectionId, item.id)}
        >
          <Trash2 />
        </Button>
      </div>
      {children}
    </Tag>
  );
}
