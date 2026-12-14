"use client";

import { ImageUp, RotateCcw } from "lucide-react";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import { useEditor } from "@/features/pages/components/editor-context";
import { mediaUrl } from "@/features/pages/data/page-assets";
import { useEditorStore } from "@/features/pages/store/page-editor-store";
import type { PageItem } from "@/features/pages/validators/page-validator";

import { ProfileAvatar } from "./profile-avatar";

export function HeroPhoto({
  sectionId,
  item,
}: {
  sectionId: string;
  item: PageItem;
}) {
  const { editing } = useEditor();
  const src = mediaUrl(item.image);

  return (
    <div className="relative">
      <ProfileAvatar key={src ?? "default"} src={src} />
      {editing ? <PhotoControls sectionId={sectionId} item={item} /> : null}
    </div>
  );
}

function PhotoControls({
  sectionId,
  item,
}: {
  sectionId: string;
  item: PageItem;
}) {
  const { slug } = useEditor();
  const inputRef = useRef<HTMLInputElement>(null);
  const busy = useEditorStore((state) => state.busy);
  const replaceImage = useEditorStore((state) => state.replaceImage);
  const upsertItem = useEditorStore((state) => state.upsertItem);

  return (
    <div
      data-no-drag=""
      className="absolute -top-3 -right-2 z-20 flex items-center gap-0.5 rounded-lg bg-background p-0.5 opacity-0 shadow-sm ring-1 ring-border transition-opacity group-hover/part:opacity-100 focus-within:opacity-100"
    >
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Replace photo"
        title="Replace photo"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
      >
        <ImageUp />
      </Button>
      {item.image ? (
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="Use the original photo"
          title="Use the original photo"
          disabled={busy}
          onClick={() => upsertItem(slug, sectionId, { id: item.id, fields: item.fields })}
        >
          <RotateCcw />
        </Button>
      ) : null}
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) void replaceImage(slug, sectionId, item.id, file);
        }}
      />
    </div>
  );
}
