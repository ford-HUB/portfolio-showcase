import { experience } from "@/features/home/data/profile";

import { ExperienceEntry } from "./experience-entry";
import { SectionHeading } from "./section-heading";

export function ExperienceList() {
  return (
    <section id="experience" className="scroll-mt-16">
      <SectionHeading title="Experience" meta="2026 — present" />
      <div className="flex flex-col gap-6">
        {experience.map((item) => (
          <ExperienceEntry key={item.role + item.org} item={item} />
        ))}
      </div>
    </section>
  );
}
