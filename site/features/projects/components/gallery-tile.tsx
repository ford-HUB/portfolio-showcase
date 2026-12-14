"use client";

import Link from "next/link";

import { EditableText } from "@/features/pages/components/editable-text";
import { useEditor } from "@/features/pages/components/editor-context";
import { itemField, textOf } from "@/features/pages/lib/document-ops";
import type { PageItem } from "@/features/pages/validators/page-validator";

import { ProjectThumb } from "./project-thumb";

export function GalleryTile({
  sectionId,
  item,
}: {
  sectionId: string;
  item: PageItem;
}) {
  const { editing } = useEditor();
  const field = (key: string) => itemField(sectionId, item, key);
  const body = (
    <>
      <ProjectThumb
        item={item}
        sizes="(min-width: 640px) 240px, 50vw"
        className="transition-shadow group-hover:shadow-md"
      />
      <div className="flex min-w-0 flex-col">
        <EditableText
          {...field("type")}
          placeholder="Type"
          className="font-mono text-[10px] tracking-wide text-muted-foreground uppercase"
        />
        <EditableText
          {...field("name")}
          placeholder="Name"
          className="text-[13px] leading-5 font-medium"
        />
        <EditableText
          {...field("caption")}
          placeholder="Caption"
          className="text-[11px] text-muted-foreground"
        />
      </div>
    </>
  );

  // A real link can't hold editable text or be dragged cleanly.
  if (editing) return <div className="group flex flex-col gap-2">{body}</div>;

  return (
    <Link
      href={textOf(item.fields.href) || "/projects"}
      className="group flex flex-col gap-2 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {body}
    </Link>
  );
}
