import { SortableItems } from "@/features/pages/components/sortable-items";
import { smColumns } from "@/features/pages/lib/columns";
import type { PageSection } from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

import { ProjectCard } from "./project-card";

export function ProjectList({ section }: { section: PageSection }) {
  return (
    <SortableItems
      section={section}
      layout="grid"
      className={cn("grid grid-cols-1 gap-4", smColumns(section.columns, 1))}
      renderItem={(item) => <ProjectCard sectionId={section.id} item={item} />}
    />
  );
}
