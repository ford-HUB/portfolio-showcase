import { capstone } from "@/features/home/data/profile";

import { ExperienceEntry } from "./experience-entry";
import { SectionHeading } from "./section-heading";

export function CapstoneProject() {
  return (
    <section id="projects" className="scroll-mt-16">
      <SectionHeading title="Capstone project" meta="Outstanding project award" />
      <ExperienceEntry item={capstone} />
    </section>
  );
}
