import { Separator } from "@/components/ui/separator";

import { BackgroundPanels } from "./background-panels";
import { CapstoneProject } from "./capstone-project";
import { ContactCard } from "./contact-card";
import { ExperienceList } from "./experience-list";
import { ProfileHero } from "./profile-hero";
import { SkillsGrid } from "./skills-grid";

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14">
        <div className="flex flex-col gap-8">
          <ProfileHero />
          <Separator />
          <ExperienceList />
          <CapstoneProject />
          <SkillsGrid />
          <BackgroundPanels />
          <ContactCard />
        </div>
      </main>
      <footer className="mx-auto w-full text-center max-w-3xl px-6 pb-8 text-[11px] text-muted-foreground">
        © 2026 Cris Dyford C. Bonghanoy · Let’s connect and build something impactful.
      </footer>
    </div>
  );
}
