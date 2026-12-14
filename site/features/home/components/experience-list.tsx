"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { EditableText } from "@/features/pages/components/editable-text";
import { useEditor } from "@/features/pages/components/editor-context";
import { SortableItems } from "@/features/pages/components/sortable-items";
import {
  itemField,
  listOf,
  sectionField,
  textOf,
} from "@/features/pages/lib/document-ops";
import type {
  PageItem,
  PageSection,
} from "@/features/pages/validators/page-validator";

import { SectionHeading } from "./section-heading";

// Bullets are plain strings; **text** marks the parts to bold.
function renderEmphasis(text: string) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-medium text-foreground">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

const bulletClass =
  "relative pl-3.5 text-[13px] leading-6 text-foreground/90 before:absolute before:top-[0.6875rem] before:left-0 before:size-1 before:rounded-full before:bg-muted-foreground/50";

function EntryHeading({ sectionId, item }: { sectionId: string; item: PageItem }) {
  const field = (key: string) => itemField(sectionId, item, key);
  return (
    <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
      <span className="shrink-0 text-[13px] font-medium">
        <EditableText {...field("role")} placeholder="Role" />
        <span className="font-normal text-muted-foreground">
          {" "}
          · <EditableText {...field("org")} placeholder="Organisation" />
        </span>
      </span>
      <EditableText
        {...field("summary")}
        placeholder="Summary"
        className="min-w-0 flex-1 text-[12px] text-muted-foreground sm:truncate"
      />
      <EditableText
        {...field("period")}
        placeholder="Period"
        className="shrink-0 font-mono text-[11px] text-muted-foreground"
      />
    </span>
  );
}

function EntryBody({ sectionId, item }: { sectionId: string; item: PageItem }) {
  const bullets = itemField(sectionId, item, "bullets");
  const stack = listOf(item.fields.stack);
  const { editing } = useEditor();
  return (
    <>
      <ul className="flex flex-col gap-1.5 border-t border-border/70 pt-3">
        {listOf(bullets.value).map((bullet, index) => (
          <EditableText
            key={`${index}-${bullet}`}
            as="li"
            path={bullets.path}
            value={listOf(bullets.value)}
            listIndex={index}
            placeholder="Highlight"
            className={bulletClass}
          >
            {renderEmphasis(bullet)}
          </EditableText>
        ))}
      </ul>
      {editing ? (
        <p className="mt-3 text-[11px] text-muted-foreground">
          Stack:{" "}
          <EditableText
            {...itemField(sectionId, item, "stack")}
            placeholder="Separate with ·"
            className="text-foreground"
          />
        </p>
      ) : (
        <div className="mt-3 flex flex-wrap gap-1">
          {stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-[11px] font-normal">
              {tech}
            </Badge>
          ))}
        </div>
      )}
    </>
  );
}

export function ExperienceList({ section }: { section: PageSection }) {
  const { editing } = useEditor();

  return (
    <section id={section.id} className="scroll-mt-16">
      <SectionHeading>
        <EditableText {...sectionField(section, "title")} placeholder="Title" />
      </SectionHeading>
      {editing ? (
        // Expanded and button-free while editing: text inside an accordion
        // trigger can't be edited, and every entry should be visible to drag.
        <SortableItems
          section={section}
          className="flex flex-col gap-3"
          itemClassName="rounded-xl border border-border bg-background px-4 py-3"
          renderItem={(item) => (
            <>
              <div className="pb-3">
                <EntryHeading sectionId={section.id} item={item} />
              </div>
              <EntryBody sectionId={section.id} item={item} />
            </>
          )}
        />
      ) : (
        <Accordion multiple className="overflow-hidden rounded-xl border border-border">
          {section.items.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger
                aria-label={`${textOf(item.fields.role)} at ${textOf(item.fields.org)}`}
                className="items-center gap-3 rounded-none px-4 py-2.5 font-normal hover:bg-muted/50 hover:no-underline focus-visible:ring-inset"
              >
                <EntryHeading sectionId={section.id} item={item} />
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <EntryBody sectionId={section.id} item={item} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </section>
  );
}
