"use client";

import { useEditor } from "@/features/pages/components/editor-context";

/** Pushes whatever comes after it to the far end of the row. */
export function HeroSpacer() {
  const { editing } = useEditor();
  if (!editing) return null;
  return (
    <div className="flex h-7 w-full min-w-14 items-center justify-center rounded-md border border-dashed border-border text-[10px] text-muted-foreground select-none">
      space
    </div>
  );
}
