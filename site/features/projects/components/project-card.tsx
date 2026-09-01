import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Project } from "@/features/projects/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  const [primaryLink] = project.links;

  return (
    <article className="relative rounded-2xl bg-muted/50 p-5 transition-colors hover:bg-muted sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
        <div
          className={cn(
            "relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl",
            !project.image &&
              cn("bg-linear-to-br ring-1 ring-border/70", project.accent),
          )}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="56px"
              className="object-contain p-2.5"
            />
          ) : (
            <Icon className="size-6 text-foreground/40" />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.accolades.map((accolade) => (
              <Badge
                key={accolade.label}
                variant={accolade.featured ? "default" : "outline"}
                className={cn(
                  "font-mono text-[10px] font-normal tracking-wide uppercase",
                  !accolade.featured && "text-muted-foreground",
                )}
              >
                {accolade.label}
              </Badge>
            ))}
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="text-base font-medium tracking-tight">
                {primaryLink ? (
                  <a
                    href={primaryLink.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
                <span className="mx-1.5 font-normal text-border">—</span>
                <span className="font-normal text-muted-foreground">
                  {project.tagline}
                </span>
              </h3>
              <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                {project.period}
              </span>
            </div>
            <p className="text-[13px] leading-6 text-muted-foreground">
              {project.description}
            </p>
          </div>

          {project.links.length > 0 ? (
            <div className="relative z-10 mt-1 flex flex-wrap gap-2">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[12px] font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    link.variant === "primary"
                      ? "bg-primary text-primary-foreground hover:bg-primary/85"
                      : "bg-background text-foreground ring-1 ring-border hover:bg-background/70",
                  )}
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              ))}
            </div>
          ) : project.note ? (
            <p className="mt-1 text-[11px] text-muted-foreground">
              {project.note}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/70 pt-3 sm:pl-[4.75rem]">
        <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
          Stack
        </span>
        {project.stack.map((tech) => (
          <span key={tech} className="font-mono text-[11px] text-foreground/70">
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
