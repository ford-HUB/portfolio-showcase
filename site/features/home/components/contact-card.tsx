import { Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { emailHref } from "@/features/home/data/profile";
import { EditableText } from "@/features/pages/components/editable-text";
import { sectionField } from "@/features/pages/lib/document-ops";
import type { PageSection } from "@/features/pages/validators/page-validator";

export function ContactCard({ section }: { section: PageSection }) {
  const field = (key: string) => sectionField(section, key);
  return (
    <Card
      id={section.id}
      size="sm"
      className="scroll-mt-16 bg-muted/40 px-4 ring-0 outline outline-border"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-0.5">
          <EditableText
            as="p"
            {...field("heading")}
            placeholder="Heading"
            className="text-sm font-medium"
          />
          <EditableText
            as="p"
            {...field("subheading")}
            placeholder="Subheading"
            className="text-[11px] text-muted-foreground"
          />
        </div>
        <Button
          size="sm"
          nativeButton={false}
          render={<a href={emailHref} target="_blank" rel="noopener noreferrer" />}
        >
          <Mail />
          <EditableText {...field("buttonLabel")} placeholder="Button label" />
        </Button>
      </div>
    </Card>
  );
}
