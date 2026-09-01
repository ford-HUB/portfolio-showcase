import { skillGroups } from "@/features/home/data/profile";

import { SectionHeading } from "./section-heading";

export function SkillsGrid() {
  return (
    <section id="skills" className="scroll-mt-16">
      <SectionHeading title="Technical skills" />
      <dl className="divide-y divide-border rounded-xl border border-border">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-baseline sm:gap-4"
          >
            <dt className="w-32 shrink-0 text-[11px] tracking-wide text-muted-foreground uppercase">
              {group.label}
            </dt>
            <dd className="text-[13px] leading-6">
              {group.items.join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
