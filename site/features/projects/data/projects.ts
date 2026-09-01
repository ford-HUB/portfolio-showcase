import type { ComponentType, SVGProps } from "react";
import {
  Boxes,
  CreditCard,
  HeartHandshake,
  LayoutTemplate,
} from "lucide-react";

export type ProjectLink = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

export type ProjectAccolade = {
  label: string;
  featured?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  period: string;
  accolades: ProjectAccolade[];
  stack: string[];
  image: string | null;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  accent: string;
  href: string | null;
  links: ProjectLink[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "uclm-cares",
    name: "UCLM CARES",
    tagline: "Community extension management platform",
    description:
      "Runs a university's community extension program end to end — proposals, events, volunteers, QR attendance and reporting — across 7+ roles, with AI event matching and real-time notifications.",
    period: "Nov 2025 — Jan 2026",
    accolades: [
      { label: "Outstanding Capstone Award", featured: true },
      { label: "40+ REST routes" },
      { label: "50+ data models" },
    ],
    stack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Socket.IO",
      "Gemini API",
      "PayMongo",
    ],
    image: null,
    icon: HeartHandshake,
    accent: "from-emerald-500/20 to-emerald-500/5",
    href: "https://github.com/ford-HUB",
    links: [
      {
        label: "View project",
        href: "https://github.com/ford-HUB",
        variant: "primary",
      },
      {
        label: "Source",
        href: "https://github.com/ford-HUB",
        variant: "secondary",
      },
    ],
  },
  {
    slug: "uisp-paymaya",
    name: "UISP–PayMaya Payment Microservice",
    tagline: "Invoice reconciliation for an ISP billing stack",
    description:
      "Takes PayMaya checkout callbacks and reconciles them against UISP invoices so billing staff stop marking payments by hand. Queued, signature-verified and shipped as a container.",
    period: "Feb 2026 — May 2026",
    accolades: [
      { label: "In production", featured: true },
      { label: "60+ invoices automated" },
      { label: "8 PHPUnit suites" },
    ],
    stack: [
      "Laravel",
      "MySQL",
      "Horizon",
      "Docker",
      "Nginx",
      "PayMaya API",
      "UISP API",
    ],
    image: null,
    icon: CreditCard,
    accent: "from-sky-500/20 to-sky-500/5",
    href: "https://github.com/ford-HUB",
    links: [
      {
        label: "View project",
        href: "https://github.com/ford-HUB",
        variant: "primary",
      },
      {
        label: "Source",
        href: "https://github.com/ford-HUB",
        variant: "secondary",
      },
    ],
  },
  {
    slug: "npax-erp",
    name: "ERP / CRM desktop suite",
    tagline: "Inventory, purchasing and warehouse modules",
    description:
      "Ongoing feature work and maintenance on a long-lived C# WinForms ERP/CRM used daily by operations staff — query tuning, stored procedures and the SSRS reports the business runs on.",
    period: "Jun 2026 — Present",
    accolades: [
      { label: "Current role", featured: true },
      { label: "Legacy modernization" },
      { label: "SQL Server · SSRS" },
    ],
    stack: ["C#", ".NET WinForms", "MS SQL Server", "SSRS/RDL", "ADO.NET"],
    image: null,
    icon: Boxes,
    accent: "from-amber-500/20 to-amber-500/5",
    href: null,
    links: [],
    note: "Internal client system — no public link",
  },
  {
    slug: "portfolio",
    name: "This portfolio",
    tagline: "A quiet, content-first résumé site",
    description:
      "Deliberately plain and single-column — no hero video, no parallax. Typography and spacing carry it, every section is local data, and semantic tokens mean dark mode is one switch away.",
    period: "Aug 2026",
    accolades: [
      { label: "Live", featured: true },
      { label: "Next.js 16 App Router" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind v4", "shadcn/ui", "Base UI"],
    image: null,
    icon: LayoutTemplate,
    accent: "from-violet-500/20 to-violet-500/5",
    href: "https://github.com/ford-HUB",
    links: [
      {
        label: "Source",
        href: "https://github.com/ford-HUB",
        variant: "primary",
      },
    ],
  },
];
