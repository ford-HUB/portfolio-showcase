import { ArrowUpRight, Lock } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { composeEmailHref } from "@/features/home/data/profile";
import { sourceLockedMessage } from "@/features/projects/data/projects";
import type { PageLink } from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

const base =
  "inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-[12px] font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

const installerLockedMessage =
  "The installer is shared on request. Click to email the owner for a copy.";

export function requestHref(what: string, projectName: string) {
  return composeEmailHref(
    `${what} request: ${projectName}`,
    `Hi Cris,\n\nI'd like to request the ${what.toLowerCase()} for ${projectName}.\n\n`,
  );
}

/** A link with no href is locked: it becomes a request-access email instead. */
export function ProjectLinks({
  links,
  projectName,
}: {
  links: PageLink[];
  projectName: string;
}) {
  return (
    <TooltipProvider>
      <div className="relative z-10 flex flex-wrap items-center gap-2">
        {links.map((link, index) => {
          const installer = link.label === "Download";
          return link.href ? (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={cn(
                base,
                index === 0
                  ? "bg-primary text-primary-foreground hover:bg-primary/85"
                  : "bg-background text-foreground ring-1 ring-border hover:bg-muted",
              )}
            >
              {link.label}
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : (
            <Tooltip key={link.label}>
              <TooltipTrigger
                render={
                  <a
                    href={requestHref(installer ? "Installer" : "Source code", projectName)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      base,
                      "bg-background text-muted-foreground ring-1 ring-border hover:text-foreground",
                    )}
                  />
                }
              >
                <Lock className="size-3" />
                {link.label}
              </TooltipTrigger>
              <TooltipContent className="max-w-60 text-center text-[11px]">
                {installer ? installerLockedMessage : sourceLockedMessage}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
