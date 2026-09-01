import type { StaticImageData } from "next/image";
import type { ComponentType, SVGProps } from "react";
import {
  BriefcaseBusiness,
  CreditCard,
  HeartHandshake,
  Map,
} from "lucide-react";

import uclmCaresLogo from "@/assets/uclmcares-logo.png";
import potchiLogo from "@/assets/potchi-logo.png";
import taraBisitaLogo from "@/assets/tara-bisita-logo.png";
import uispLogo from "@/assets/uisp-logo.png";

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
  image: string | StaticImageData | null;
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
    image: uclmCaresLogo,
    icon: HeartHandshake,
    accent: "from-emerald-500/20 to-emerald-500/5",
    href: "https://uclmcares.online/",
    links: [
      {
        label: "View project",
        href: "https://uclmcares.online/",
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
    image: uispLogo,
    icon: CreditCard,
    accent: "from-sky-500/20 to-sky-500/5",
    href: "https://github.com/ford-HUB",
    links: [
      {
        label: "Source",
        href: "https://github.com/ford-HUB",
        variant: "primary",
      },
    ],
    note: "Backend microservice — API only, no public UI",
  },
  {
    slug: "tara-bisita",
    name: "TaraBisita Cebu",
    tagline: "Tourism marketplace for Cebu businesses and travellers",
    description:
      "A full-stack platform for discovering the beaches, heritage and flavours of Cebu — role-based dashboards for tourism businesses, bookings, cart and checkout, real-time messaging, subscriptions and analytics.",
    period: "May 2026",
    accolades: [
      { label: "Live", featured: true },
      { label: "PWA" },
      { label: "Role-based dashboards" },
    ],
    stack: [
      "React",
      "Vite",
      "Zustand",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Xendit",
      "Cloudinary",
    ],
    image: taraBisitaLogo,
    icon: Map,
    accent: "from-orange-500/20 to-orange-500/5",
    href: "https://tara-bisita-web.vercel.app/",
    links: [
      {
        label: "View project",
        href: "https://tara-bisita-web.vercel.app/",
        variant: "primary",
      },
      {
        label: "Source",
        href: "https://github.com/ford-HUB/tarabisita-cebu-pwa",
        variant: "secondary",
      },
    ],
  },
  {
    slug: "potchi",
    name: "Potchi",
    tagline: "A kinder job-application tracker",
    description:
      "Replaces the job-hunt spreadsheet with a Kanban board — applications move from applied to interview to offer, follow-up reminders nudge you on time, and response-rate stats show what is actually working.",
    period: "Jul 2026 — Aug 2026",
    accolades: [
      { label: "Live", featured: true },
      { label: "Next.js 16 + NestJS 11" },
      { label: "Google OAuth" },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Tailwind v4",
      "Docker",
    ],
    image: potchiLogo,
    icon: BriefcaseBusiness,
    accent: "from-rose-500/20 to-rose-500/5",
    href: "https://potchi-job-assistant.vercel.app/",
    links: [
      {
        label: "View project",
        href: "https://potchi-job-assistant.vercel.app/",
        variant: "primary",
      },
      {
        label: "Source",
        href: "https://github.com/ford-HUB/potchi-job-assistant",
        variant: "secondary",
      },
    ],
  },
];
