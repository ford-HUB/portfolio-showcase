import { ArrowDown, Mail, MapPin } from "lucide-react";

import { ThemeToggle } from "@/components/common/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { emailHref, socials } from "@/features/home/data/profile";
import { EditableText } from "@/features/pages/editable-text";
import { SortableParts } from "@/features/pages/sortable-parts";
import { heroZoneOf, type HeroZone } from "@/features/pages/data/hero-parts";
import { sectionField } from "@/features/pages/lib/document-ops";
import type {
  PageItem,
  PageSection,
} from "@/validators/page-validator";

import { ViewerBadge } from "@/features/viewers/viewer-counter";

import { HeroPhoto } from "./hero-photo";
import { SocialLink } from "./social-links";
import { HeroSpacer } from "./hero-spacer";

const socialById = new Map(
  socials.map((social) => [social.label.toLowerCase(), social]),
);

export function ProfileHero({ section }: { section: PageSection }) {
  const field = (key: string) => sectionField(section, key);
  const zone = (name: HeroZone) =>
    section.items.filter((item) => heroZoneOf(item.id) === name);

  const renderPart = (item: PageItem) => {
    switch (item.id) {
      case "avatar":
        return <HeroPhoto sectionId={section.id} item={item} />;
      case "intro":
        return (
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col gap-1">
              <EditableText
                as="h1"
                {...field("name")}
                placeholder="Your name"
                className="text-2xl font-semibold tracking-tight"
              />
              <p className="text-[13px] text-muted-foreground">
                <EditableText {...field("headline")} placeholder="Headline" />
                <span className="mx-1.5 text-border">/</span>
                <EditableText {...field("subheadline")} placeholder="Subheadline" />
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Badge
                variant="outline"
                className="gap-1.5 text-[11px] font-normal text-muted-foreground"
              >
                <span className="size-1.5 rounded-full bg-emerald-500" />
                <EditableText {...field("currentRole")} placeholder="Current role" />
              </Badge>
              <Badge
                variant="outline"
                className="gap-1 text-[11px] font-normal text-muted-foreground"
              >
                <MapPin />
                <EditableText {...field("location")} placeholder="Location" />
              </Badge>
            </div>
          </div>
        );
      case "primary-cta":
        return (
          <Button
            size="sm"
            nativeButton={false}
            render={<a href={emailHref} target="_blank" rel="noopener noreferrer" />}
          >
            <Mail />
            <EditableText {...field("primaryCta")} placeholder="Button label" />
          </Button>
        );
      case "secondary-cta":
        return (
          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            render={<a href="#work" />}
            className="text-muted-foreground"
          >
            <ArrowDown />
            <EditableText {...field("secondaryCta")} placeholder="Button label" />
          </Button>
        );
      case "spacer":
        return <HeroSpacer />;
      case "theme":
        return (
          <div className="flex items-center justify-between gap-2">
            <ThemeToggle />
            <ViewerBadge className="sm:hidden" />
          </div>
        );
      default: {
        const social = socialById.get(item.id);
        return social ? <SocialLink social={social} /> : null;
      }
    }
  };

  return (
    <section id={section.id} className="flex flex-col gap-6">
      <SortableParts
        sectionId={section.id}
        group="header"
        items={zone("header")}
        className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6"
        partClassName={(item) =>
          item.id === "intro" ? "min-w-0 sm:flex-1" : "shrink-0 self-start"
        }
        renderPart={renderPart}
      />

      <div className="flex flex-col gap-3 text-[13px] leading-6 text-foreground/90">
        <EditableText as="p" {...field("bio")} placeholder="Bio" multiline />
        <EditableText
          as="p"
          {...field("secondaryBio")}
          placeholder="Second paragraph"
          multiline
          className="text-muted-foreground"
        />
      </div>

      <TooltipProvider>
        <SortableParts
          sectionId={section.id}
          group="actions"
          items={zone("actions")}
          // Under 375px socials wrap together.
          className="flex flex-wrap items-center gap-x-1.5 gap-y-2 max-[375px]:gap-y-1 sm:gap-2"
          partClassName={(item) =>
            item.id === "spacer"
              ? "flex-1 max-[375px]:basis-full"
              : item.id === "theme"
                ? "max-sm:basis-full max-[375px]:mt-1"
                : undefined
          }
          renderPart={renderPart}
        />
      </TooltipProvider>
    </section>
  );
}
