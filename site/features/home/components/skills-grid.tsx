import { EditableText } from "@/features/pages/components/editable-text";
import { DocumentIcon } from "@/features/pages/components/document-icon";
import { SortableItems } from "@/features/pages/components/sortable-items";
import { smColumns } from "@/features/pages/lib/columns";
import { itemField, sectionField } from "@/features/pages/lib/document-ops";
import type { PageSection } from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./section-heading";

export function SkillsGrid({ section }: { section: PageSection }) {
  return (
    <section id={section.id} className="scroll-mt-16">
      <SectionHeading>
        <EditableText {...sectionField(section, "title")} placeholder="Title" />
      </SectionHeading>
      <SortableItems
        section={section}
        layout="grid"
        className={cn(
          "grid grid-cols-1 gap-x-8 gap-y-3",
          smColumns(section.columns, 2),
        )}
        itemClassName="flex flex-col gap-0.5"
        renderItem={(item) => (
            <>
              <div className="flex items-center gap-1.5 text-[11px] tracking-wide text-muted-foreground uppercase">
                {item.icon ? (
                  <DocumentIcon name={item.icon} className="size-3" aria-hidden />
                ) : null}
                <EditableText
                  {...itemField(section.id, item, "label")}
                  placeholder="Label"
                />
              </div>
              <EditableText
                as="p"
                {...itemField(section.id, item, "items")}
                placeholder="Separate with ·"
                className="text-[13px] leading-6"
              />
            </>
        )}
      />
    </section>
  );
}
