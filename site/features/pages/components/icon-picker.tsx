"use client";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { icons } from "@/features/pages/data/page-assets";
import { cn } from "@/lib/utils";

import { DocumentIcon } from "./document-icon";

export function IconGrid({
  value,
  onSelect,
}: {
  value: string | undefined;
  onSelect: (key: string) => void;
}) {
  return (
    <div className="grid grid-cols-8 gap-0.5">
      {Object.entries(icons).map(([key, Icon]) => (
        <button
          key={key}
          type="button"
          title={key}
          aria-label={key}
          aria-pressed={value === key}
          onClick={() => onSelect(key)}
          className={cn(
            "flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
            value === key && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
          )}
        >
          <Icon className="size-3.5" />
        </button>
      ))}
    </div>
  );
}

export function IconPicker({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (key: string) => void;
}) {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Card icon"
            title="Card icon"
          />
        }
      >
        <DocumentIcon name={value} />
      </PopoverTrigger>
      <PopoverContent data-no-drag="" className="w-auto p-2" align="end">
        <p className="px-0.5 text-[11px] text-muted-foreground">Card icon</p>
        <IconGrid value={value} onSelect={onChange} />
      </PopoverContent>
    </Popover>
  );
}
