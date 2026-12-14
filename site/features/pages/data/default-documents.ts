import {
  education,
  experience,
  profile,
  skillGroups,
} from "@/features/home/data/profile";
import {
  earlierProjects,
  galleryItems,
  projects,
} from "@/features/projects/data/projects";
import { defaultHeroItems } from "@/features/pages/data/hero-parts";
import {
  accentKey,
  iconKey,
  logoKey,
  screenshotKey,
} from "@/features/pages/data/page-assets";
import type {
  PageDocument,
  PageSlug,
} from "@/features/pages/validators/page-validator";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64) || "item";

/** Drops undefined keys so the document round-trips through JSON unchanged. */
const media = (entry: {
  icon: unknown;
  screenshot?: Parameters<typeof screenshotKey>[0];
  logo?: Parameters<typeof logoKey>[0];
  accent: string;
}) => {
  const image = screenshotKey(entry.screenshot);
  const logo = logoKey(entry.logo);
  return {
    icon: iconKey(entry.icon),
    ...(image ? { image } : {}),
    ...(logo ? { logo } : {}),
    accent: accentKey(entry.accent),
  };
};

/** The page as the code ships it; used until a layout is saved to the database. */
export const homeDocument: PageDocument = {
  version: 1,
  sections: [
    {
      id: "hero",
      type: "hero",
      fields: {
        name: profile.name,
        headline: profile.headline,
        subheadline: profile.subheadline,
        currentRole: profile.currentRole,
        location: profile.location,
        bio: profile.bio,
        secondaryBio: profile.secondaryBio,
        primaryCta: "Get in touch",
        secondaryCta: "See work",
      },
      items: defaultHeroItems(),
    },
    { id: "divider", type: "divider", fields: {}, items: [] },
    {
      id: "work",
      type: "gallery",
      columns: 3,
      fields: { title: "Work", linkLabel: "See every project in detail" },
      items: galleryItems.map((item) => ({
        id: slugify(item.key),
        ...media(item),
        fields: {
          name: item.name,
          type: item.type,
          caption: item.caption,
          href: item.href,
        },
      })),
    },
    {
      id: "experience",
      type: "experience",
      fields: { title: "Experience" },
      items: experience.map((item) => ({
        id: slugify(`${item.role}-${item.org}`),
        fields: {
          role: item.role,
          org: item.org,
          summary: item.summary,
          period: item.period,
          bullets: item.bullets,
          stack: item.stack,
        },
      })),
    },
    {
      id: "skills",
      type: "skills",
      columns: 2,
      fields: { title: "Stack" },
      items: skillGroups.map((group) => ({
        id: slugify(group.label),
        fields: { label: group.label, items: group.items },
      })),
    },
    {
      id: "contact",
      type: "contact",
      fields: {
        heading: "Have a system to build or fix?",
        subheading: `Web platforms, APIs, payment integrations and desktop apps · ${profile.location}`,
        buttonLabel: profile.email,
      },
      items: [],
    },
  ],
  footer: {
    primary: `${education.degree}, ${education.school} ’26 · Outstanding Capstone Award`,
    secondary: `© 2026 ${profile.name}`,
  },
};

export const projectsDocument: PageDocument = {
  version: 1,
  sections: [
    {
      id: "header",
      type: "page-header",
      fields: {
        title: "Projects",
        intro:
          "Platforms, services and tools I have built — on my own, leading a small team, or contributing to someone else's. Each one says which.",
      },
      items: [],
    },
    {
      id: "projects",
      type: "project-list",
      columns: 1,
      fields: {},
      items: projects.map((project) => ({
        id: slugify(project.slug),
        ...media(project),
        fields: {
          name: project.name,
          type: project.type,
          tagline: project.tagline,
          description: project.description,
          status: project.status,
          role: project.role,
          period: project.period,
          highlights: project.highlights,
          stack: project.stack,
          note: project.note ?? "",
        },
        links: project.links.map((link) => ({
          label: link.label,
          href: link.href ?? "",
        })),
      })),
    },
    {
      id: "earlier-work",
      type: "earlier-work",
      columns: 3,
      fields: { title: "Freelance" },
      items: earlierProjects
        .filter((item) => item.origin === "Freelance")
        .map((item) => ({
          id: slugify(item.name),
          ...media(item),
          fields: {
            name: item.name,
            type: item.type,
            summary: item.summary,
            stack: item.stack,
            origin: item.origin ?? "",
          },
        })),
    },
  ],
  footer: {
    primary: `© 2026 ${profile.name} · Let’s connect and build something impactful.`,
  },
};

export const defaultDocuments: Record<PageSlug, PageDocument> = {
  home: homeDocument,
  projects: projectsDocument,
};

export { slugify };
