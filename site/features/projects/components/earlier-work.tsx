"use client";

import { Lock } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SectionHeading } from "@/features/home/components/section-heading";
import { EditableText } from "@/features/pages/components/editable-text";
import { useEditor } from "@/features/pages/components/editor-context";
import { SortableItems } from "@/features/pages/components/sortable-items";
import { smColumns } from "@/features/pages/lib/columns";
import {
  itemField,
  sectionField,
  textOf,
} from "@/features/pages/lib/document-ops";
import type {
  PageItem,
  PageSection,
} from "@/features/pages/validators/page-validator";
import { sourceLockedMessage } from "@/features/projects/data/projects";
import { cn } from "@/lib/utils";

import { requestHref } from "./project-links";
import { ProjectThumb } from "./project-thumb";

const cardClass =
  "group flex flex-col gap-2 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

function CardContent({ sectionId, item }: { sectionId: string; item: PageItem }) {
  const field = (key: string) => itemField(sectionId, item, key);
  const origin = textOf(item.fields.origin);
  const { editing } = useEditor();
  return (
    <>
      <ProjectThumb
        item={item}
        sizes="(min-width: 640px) 240px, 50vw"
        className="transition-shadow group-hover:shadow-md"
      />
      <div className="flex min-w-0 flex-col gap-0.5">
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
          {...field("summary")}
          placeholder="Summary"
          className="text-[12px] leading-5 text-muted-foreground"
        />
        <span className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
          <span className="min-w-0 flex-1 truncate">
            {origin || editing ? (
              <>
                <EditableText {...field("origin")} placeholder="Origin" />
                {" · "}
              </>
            ) : null}
            <EditableText {...field("stack")} placeholder="Stack" />
          </span>
          <Lock className="size-3 shrink-0 transition-colors group-hover:text-foreground" />
        </span>
      </div>
    </>
  );
}

/** Smaller past work (freelance) as preview cards; source requests go by email. */
export function EarlierWork({ section }: { section: PageSection }) {
  const { editing } = useEditor();
  return (
    <section id={section.id} className="scroll-mt-16">
      <SectionHeading>
        <EditableText {...sectionField(section, "title")} placeholder="Title" />
      </SectionHeading>
      <TooltipProvider>
        <SortableItems
          section={section}
          layout="grid"
          className={cn(
            "grid grid-cols-2 gap-x-4 gap-y-6",
            smColumns(section.columns, 3),
          )}
          renderItem={(item) =>
            editing ? (
              <div className={cardClass}>
                <CardContent sectionId={section.id} item={item} />
              </div>
            ) : (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <a
                      href={requestHref("Source code", textOf(item.fields.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cardClass}
                    />
                  }
                >
                  <CardContent sectionId={section.id} item={item} />
                </TooltipTrigger>
                <TooltipContent className="text-[11px]">
                  {sourceLockedMessage}
                </TooltipContent>
              </Tooltip>
            )
          }
        />
      </TooltipProvider>
    </section>
  );
}
