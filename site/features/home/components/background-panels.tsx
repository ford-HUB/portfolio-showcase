import {
  awards,
  certifications,
  competencies,
  education,
  languages,
} from "@/features/home/data/profile";

import { SectionHeading } from "./section-heading";

export function BackgroundPanels() {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <section>
        <SectionHeading title="Education" />
        <div className="rounded-xl border border-border px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="text-sm font-medium">{education.degree}</h3>
            <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
              {education.period}
            </span>
          </div>
          <p className="mt-0.5 text-[13px] text-foreground/90">
            {education.school}
          </p>
          <p className="text-[11px] text-muted-foreground">
            {education.detail}
          </p>
        </div>

        <div className="mt-6">
          <SectionHeading title="Awards" />
          <ul className="flex flex-col gap-1.5">
            {awards.map((award) => (
              <li
                key={award}
                className="relative pl-3.5 text-[13px] leading-6 text-foreground/90 before:absolute before:top-[0.6875rem] before:left-0 before:size-1 before:rounded-full before:bg-muted-foreground/50"
              >
                {award}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <SectionHeading title="Certifications" />
        <ul className="divide-y divide-border rounded-xl border border-border">
          {certifications.map((cert) => (
            <li key={cert} className="px-4 py-2.5 text-[13px] leading-5">
              {cert}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <SectionHeading title="Competencies" />
            <p className="text-[13px] leading-6">{competencies.join(" · ")}</p>
          </div>
          <div>
            <SectionHeading title="Languages" />
            <p className="text-[13px] leading-6">{languages.join(" · ")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
