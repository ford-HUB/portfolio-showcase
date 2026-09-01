import Link from "next/link";
import { ArrowUpRight, FolderGit2, Mail, MapPin } from "lucide-react";

import { ThemeToggle } from "@/components/common/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { emailHref, facts, profile } from "@/features/home/data/profile";

import { ProfileAvatar } from "./profile-avatar";
import { SocialLinks } from "./social-links";

export function ProfileHero() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
        <ProfileAvatar />

        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              {profile.name}
            </h1>
            <p className="text-[13px] text-muted-foreground">
              {profile.headline}
              <span className="mx-1.5 text-border">/</span>
              {profile.subheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Badge
              variant="outline"
              className="gap-1.5 text-[11px] font-normal text-muted-foreground"
            >
              <span className="size-1.5 rounded-full bg-emerald-500" />
              {profile.currentRole}
            </Badge>
            <Badge
              variant="outline"
              className="gap-1 text-[11px] font-normal text-muted-foreground"
            >
              <MapPin />
              {profile.location}
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 text-[13px] leading-6 text-foreground/90">
        <p>{profile.bio}</p>
        <p className="text-muted-foreground">{profile.secondaryBio}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" render={<a href={emailHref} target="_blank" rel="noopener noreferrer" />}>
          <Mail />
          Get in touch
        </Button>
        <Button
          size="sm"
          variant="outline"
          render={<a href="#experience" />}
          className="text-muted-foreground"
        >
          See experience
          <ArrowUpRight />
        </Button>
        <Button
          size="sm"
          variant="outline"
          render={<Link href="/projects" />}
          className="text-muted-foreground"
        >
          <FolderGit2 />
          Projects
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <SocialLinks />
          <ThemeToggle />
        </div>
      </div>

      <dl className="grid grid-cols-1 divide-y divide-border rounded-xl border border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-0.5 px-4 py-3">
            <dt className="text-[11px] tracking-wide text-muted-foreground uppercase">
              {fact.label}
            </dt>
            <dd className="text-[13px] font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
