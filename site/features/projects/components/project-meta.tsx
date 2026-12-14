import { Badge } from "@/components/ui/badge";
import { EditableText } from "@/features/pages/components/editable-text";
import { itemField, listOf } from "@/features/pages/lib/document-ops";
import type { PageItem } from "@/features/pages/validators/page-validator";

export function ProjectMeta({
  sectionId,
  item,
}: {
  sectionId: string;
  item: PageItem;
}) {
  const field = (key: string) => itemField(sectionId, item, key);
  const highlights = field("highlights");
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <Badge className="font-mono text-[10px] font-normal tracking-wide uppercase">
        <EditableText {...field("status")} placeholder="Status" />
      </Badge>
      <Badge variant="outline" className="text-[11px] font-normal">
        <EditableText {...field("type")} placeholder="Type" />
      </Badge>
      <span className="text-[11px] text-muted-foreground">
        <EditableText {...field("role")} placeholder="Role" />
        {listOf(highlights.value).map((highlight, index) => (
          <span key={`${index}-${highlight}`}>
            <span className="mx-1.5 text-border">·</span>
            <EditableText
              path={highlights.path}
              value={listOf(highlights.value)}
              listIndex={index}
              placeholder="Highlight"
            />
          </span>
        ))}
      </span>
      <EditableText
        {...field("period")}
        placeholder="Period"
        className="ml-auto shrink-0 font-mono text-[11px] text-muted-foreground"
      />
    </div>
  );
}
