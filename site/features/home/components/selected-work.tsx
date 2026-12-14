import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { GalleryTile } from "@/features/projects/components/gallery-tile";
import { EditableText } from "@/features/pages/components/editable-text";
import { SortableItems } from "@/features/pages/components/sortable-items";
import { smColumns } from "@/features/pages/lib/columns";
import { sectionField } from "@/features/pages/lib/document-ops";
import type { PageSection } from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./section-heading";

export function SelectedWork({ section }: { section: PageSection }) {
  return (
    <section id={section.id} className="scroll-mt-16">
      <SectionHeading>
        <EditableText {...sectionField(section, "title")} placeholder="Title" />
      </SectionHeading>
      <SortableItems
        section={section}
        layout="grid"
        className={cn(
          "grid grid-cols-2 gap-x-4 gap-y-6",
          smColumns(section.columns, 3),
        )}
        renderItem={(item) => <GalleryTile sectionId={section.id} item={item} />}
      />
      <Link
        href="/projects"
        className="mt-5 inline-flex items-center gap-1.5 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <EditableText
          {...sectionField(section, "linkLabel")}
          placeholder="Link label"
        />
        <ArrowRight className="size-3.5" />
      </Link>
    </section>
  );
}
