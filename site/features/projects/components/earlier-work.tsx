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
import { DocumentIcon } from "@/features/pages/components/document-icon";
import { useEditor } from "@/features/pages/components/editor-context";
import { SortableItems } from "@/features/pages/components/sortable-items";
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

import { requestHref } from "./project-links";

const rowClass =
  "group flex items-baseline gap-3 px-4 py-2.5 text-[13px] transition-colors outline-none hover:bg-muted/50 focus-visible:bg-muted/50";

function RowContent({ sectionId, item }: { sectionId: string; item: PageItem }) {
  const field = (key: string) => itemField(sectionId, item, key);
  const origin = textOf(item.fields.origin);
  const { editing } = useEditor();
  return (
    <>
      {item.icon ? (
        <DocumentIcon
          name={item.icon}
          className="size-3.5 shrink-0 self-center text-muted-foreground"
          aria-hidden
        />
      ) : null}
      <EditableText {...field("name")} placeholder="Name" className="shrink-0 font-medium" />
      <span className="min-w-0 flex-1 truncate text-muted-foreground">
        <EditableText {...field("type")} placeholder="Type" /> ·{" "}
        <EditableText {...field("summary")} placeholder="Summary" />
      </span>
      <span className="hidden shrink-0 font-mono text-[11px] text-muted-foreground sm:inline">
        {origin || editing ? (
          <>
            <EditableText {...field("origin")} placeholder="Origin" />
            {" · "}
          </>
        ) : null}
        <EditableText {...field("stack")} placeholder="Stack" />
      </span>
      <Lock className="size-3 shrink-0 self-center text-muted-foreground transition-colors group-hover:text-foreground" />
    </>
  );
}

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
          as="ul"
          itemAs="li"
          className="divide-y divide-border rounded-xl border border-border"
          renderItem={(item) =>
            editing ? (
              <div className={rowClass}>
                <RowContent sectionId={section.id} item={item} />
              </div>
            ) : (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <a
                      href={requestHref("Source code", textOf(item.fields.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={rowClass}
                    />
                  }
                >
                  <RowContent sectionId={section.id} item={item} />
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
