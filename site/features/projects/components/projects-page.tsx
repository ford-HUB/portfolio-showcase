import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ThemeToggle } from "@/components/common/theme-toggle";
import { profile } from "@/features/home/data/profile";
import { projects } from "@/features/projects/data/projects";

import { ProjectCard } from "./project-card";

export function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14">
        <div className="flex flex-col gap-8">
          <header className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-1.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3" />
                {profile.shortName}
              </Link>
              <ThemeToggle />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">
                Projects
              </h1>
              <p className="max-w-xl text-[13px] leading-6 text-muted-foreground">
                Systems I have built or maintained — ERP modules, payment
                services and full-stack platforms. Each card opens the project
                where a public link exists.
              </p>
            </div>
          </header>

          <div className="flex flex-col gap-4">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </main>
      <footer className="mx-auto w-full max-w-3xl px-6 pb-8 text-center text-[11px] text-muted-foreground">
        © 2026 {profile.name} · Let’s connect and build something impactful.
      </footer>
    </div>
  );
}
