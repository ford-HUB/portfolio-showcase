"use client";

import { EditableText } from "@/features/pages/components/editable-text";
import { useEditor } from "@/features/pages/components/editor-context";
import { itemField, textOf } from "@/features/pages/lib/document-ops";
import type { PageItem } from "@/features/pages/validators/page-validator";

import { ProjectLinks } from "./project-links";
import { ProjectMeta } from "./project-meta";
import { ProjectThumb } from "./project-thumb";

export function ProjectCard({
  sectionId,
  item,
}: {
  sectionId: string;
  item: PageItem;
}) {
  const { editing } = useEditor();
  const field = (key: string) => itemField(sectionId, item, key);
  const name = textOf(item.fields.name);
  const links = item.links ?? [];
  const primaryHref = links[0]?.href;

  return (
    <article
      id={item.id}
      className="group @container relative h-full scroll-mt-16 rounded-2xl bg-muted/50 p-4 transition-colors hover:bg-muted @xl:p-5"
    >
      <div className="flex flex-col gap-4 @xl:flex-row @xl:gap-5">
        <ProjectThumb
          item={item}
          sizes="(min-width: 640px) 224px, 100vw"
          className="@xl:w-56 @xl:self-start"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <ProjectMeta sectionId={sectionId} item={item} />

          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-medium tracking-tight">
              {primaryHref && !editing ? (
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {name}
                </a>
              ) : (
                <EditableText {...field("name")} placeholder="Name" />
              )}
              <span className="mx-1.5 font-normal text-border">—</span>
              <EditableText
                {...field("tagline")}
                placeholder="Tagline"
                className="font-normal text-muted-foreground"
              />
            </h3>
            <EditableText
              as="p"
              {...field("description")}
              placeholder="Description"
              multiline
              className="text-[13px] leading-6 text-muted-foreground"
            />
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
            <ProjectLinks links={links} projectName={name} />
            <EditableText
              {...field("note")}
              placeholder="Note (optional)"
              className="text-[11px] text-muted-foreground"
            />
          </div>
        </div>
      </div>

      <EditableText
        as="p"
        {...field("stack")}
        placeholder="Stack, separated with ·"
        className="mt-4 block border-t border-border/70 pt-3 font-mono text-[11px] text-foreground/70 @xl:pl-[15.25rem]"
      />
    </article>
  );
}
