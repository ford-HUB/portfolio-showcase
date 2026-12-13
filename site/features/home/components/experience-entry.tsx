import { Badge } from "@/components/ui/badge";
import type { ExperienceItem } from "@/features/home/data/profile";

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

export function ExperienceEntry({ item }: { item: ExperienceItem }) {
  return (
    <article className="relative pl-4 before:absolute before:top-1.5 before:left-0 before:h-[calc(100%-0.375rem)] before:w-px before:bg-border after:absolute after:top-1.5 after:-left-[3px] after:size-[7px] after:rounded-full after:bg-border">
      <div className="flex flex-col gap-0.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h3 className="text-sm font-medium">
            {item.role}
            {item.project ? (
              <>
                <span className="mx-1.5 font-normal text-border">—</span>
                <span className="font-normal text-muted-foreground">
                  {item.project}
                </span>
              </>
            ) : null}
          </h3>
          <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
            {item.period}
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground">{item.org}</p>
      </div>

      <ul className="mt-2.5 flex flex-col gap-1.5">
        {item.bullets.map((bullet) => (
          <li
            key={bullet}
            className="relative pl-3.5 text-[13px] leading-6 text-foreground/90 before:absolute before:top-[0.6875rem] before:left-0 before:size-1 before:rounded-full before:bg-muted-foreground/50"
          >
            {renderEmphasis(bullet)}
          </li>
        ))}
      </ul>

      <div className="mt-2.5 flex flex-wrap gap-1">
        {item.stack.map((tech) => (
          <Badge
            key={tech}
            variant="secondary"
            className="text-[11px] font-normal"
          >
            {tech}
          </Badge>
        ))}
      </div>
    </article>
  );
}
