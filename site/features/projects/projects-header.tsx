import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ThemeToggle } from "@/components/common/theme-toggle";
import { profile } from "@/features/home/data/profile";
import { ViewerBadge } from "@/features/viewers/viewer-counter";
import { EditableText } from "@/features/pages/editable-text";
import { sectionField } from "@/features/pages/lib/document-ops";
import type { PageSection } from "@/validators/page-validator";

export function ProjectsHeader({ section }: { section: PageSection }) {
  return (
    <header id={section.id} className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-1.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3" />
          {profile.shortName}
        </Link>
        <div className="flex items-center gap-2">
          <ViewerBadge className="sm:hidden" />
          <ThemeToggle />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <EditableText
          as="h1"
          {...sectionField(section, "title")}
          placeholder="Title"
          className="text-2xl font-semibold tracking-tight"
        />
        <EditableText
          as="p"
          {...sectionField(section, "intro")}
          placeholder="Intro"
          multiline
          className="max-w-xl text-[13px] leading-6 text-muted-foreground"
        />
      </div>
    </header>
  );
}
