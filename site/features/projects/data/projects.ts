import type { StaticImageData } from "next/image";
import type { ComponentType, SVGProps } from "react";
import {
  BriefcaseBusiness,
  Bus,
  CalendarSync,
  Clapperboard,
  CreditCard,
  Eye,
  GraduationCap,
  HeartHandshake,
  Map,
  MessagesSquare,
  PackageSearch,
} from "lucide-react";

import uclmCaresLogo from "@/assets/uclmcares-logo.png";
import nxLogSyncLogo from "@/assets/nxlogsync-logo.png";
import potchiLogo from "@/assets/potchi-logo.png";
import taraBisitaLogo from "@/assets/tara-bisita-logo.png";
import uispLogo from "@/assets/uisp-logo.png";
import moveSyncLogo from "@/assets/movesync-logo.png";
import lostAndFoundLogo from "@/assets/lost-and-found-logo.png";
import caresShot from "@/assets/screenshots/cares-infra.jpg";
import irisClickShot from "@/assets/screenshots/irisclick.jpg";
import potchiShot from "@/assets/screenshots/potchi.jpg";
import taraBisitaShot from "@/assets/screenshots/tara-bisita.jpg";
import moveSyncShot from "@/assets/screenshots/movesync.jpg";
import uispShot from "@/assets/screenshots/uisp.jpg";
import nxLogSyncShot from "@/assets/screenshots/nxlogsync.jpg";
import lostAndFoundShot from "@/assets/screenshots/lost-and-found.jpg";
import movieMoToShot from "@/assets/screenshots/moviemoto.jpg";
import { MovieMoToIllustration } from "@/features/projects/components/project-illustrations";

type SvgComponent = ComponentType<SVGProps<SVGSVGElement>>;

export const sourceLockedMessage =
  "Source code is protected. Click to email the owner for access.";

export type ProjectLink = {
  label: string;
  variant: "primary" | "secondary";
} & (
  | { href: string; locked?: never }
  /** Shown instead of a link; the text is the hover message. */
  | { href?: never; locked: string }
);

export type Project = {
  slug: string;
  name: string;
  /** What kind of system it is, in a client's words. */
  type: string;
  tagline: string;
  description: string;
  period: string;
  /** The one proof point shown first; must be true today. */
  status: string;
  /** Who built it, as the user describes it. */
  role: string;
  highlights: string[];
  stack: string[];
  screenshot: StaticImageData | null;
  logo: StaticImageData | null;
  /** Drawn mark for tiles with no screenshot or logo. */
  illustration?: SvgComponent;
  icon: SvgComponent;
  accent: string;
  links: ProjectLink[];
  note?: string;
};

export type EarlierProject = {
  name: string;
  type: string;
  summary: string;
  stack: string;
  screenshot?: StaticImageData;
  logo?: StaticImageData;
  illustration?: SvgComponent;
  icon: SvgComponent;
  accent: string;
  /** How the work came about, shown before the stack. */
  origin?: "Freelance";
  /** Fills the home gallery after the main projects. */
  inGallery: boolean;
};

export type GalleryItem = {
  key: string;
  name: string;
  type: string;
  caption: string;
  href: string;
  screenshot: StaticImageData | null;
  logo: StaticImageData | null;
  illustration?: SvgComponent;
  icon: SvgComponent;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "cares",
    name: "CARES",
    type: "Volunteer management",
    tagline: "AI-enhanced community extension and volunteer platform",
    description:
      "Lead developer for a UCLM capstone team. A Flutter app for volunteers and a web dashboard for CARES staff, with geolocation attendance, digital certificates and automatic notifications, backed by six Python microservices for ID-card validation, face verification, interest-based event matching and K-Means clustering of community needs.",
    period: "May 2026 — Present",
    status: "Live",
    role: "Lead developer",
    highlights: ["Web + mobile", "6 microservices"],
    stack: ["React", "NestJS", "Prisma", "Flutter", "FastAPI"],
    screenshot: caresShot,
    logo: uclmCaresLogo,
    icon: HeartHandshake,
    accent: "from-emerald-500/20 to-emerald-500/5",
    links: [
      {
        label: "View project",
        href: "https://cares-infra.vercel.app/",
        variant: "primary",
      },
      {
        label: "Source",
        variant: "secondary",
        locked: sourceLockedMessage,
      },
    ],
  },
  {
    slug: "potchi",
    name: "Potchi",
    type: "Job-application tracker",
    tagline: "A kinder job-application tracker",
    description:
      "Replaces the job-hunt spreadsheet with a Kanban board — applications move from applied to interview to offer, follow-up reminders nudge you on time, and response-rate stats show what is actually working.",
    period: "Jul 2026 — Aug 2026",
    status: "Live",
    role: "Solo",
    highlights: ["Google OAuth"],
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Redis"],
    screenshot: potchiShot,
    logo: potchiLogo,
    icon: BriefcaseBusiness,
    accent: "from-rose-500/20 to-rose-500/5",
    links: [
      {
        label: "View project",
        href: "https://potchi-job-assistant.vercel.app/",
        variant: "primary",
      },
      {
        label: "Source",
        variant: "secondary",
        locked: sourceLockedMessage,
      },
    ],
  },
  {
    slug: "tara-bisita",
    name: "TaraBisita Cebu",
    type: "Tourism marketplace",
    tagline: "Tourism marketplace for Cebu businesses and travellers",
    description:
      "Discovery for the beaches, heritage and food of Cebu, with role-based dashboards for tourism businesses, bookings, cart and checkout, real-time messaging, subscriptions and analytics.",
    period: "May 2026",
    status: "Live",
    role: "Solo",
    highlights: ["PWA", "Xendit payments"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    screenshot: taraBisitaShot,
    logo: taraBisitaLogo,
    icon: Map,
    accent: "from-orange-500/20 to-orange-500/5",
    links: [
      {
        label: "View project",
        href: "https://tara-bisita-web.vercel.app/",
        variant: "primary",
      },
      {
        label: "Source",
        variant: "secondary",
        locked: sourceLockedMessage,
      },
    ],
  },
  {
    slug: "movesync",
    name: "MoveSync",
    type: "Transit tracking",
    tagline: "Real-time public transport tracking for commuters and drivers",
    description:
      "Commuters watch vehicles move live on a 3D map with stop ETAs, nearby departures, fares and occupancy. Drivers run trips and set fares from the same app, and operators manage routes, fleets and service alerts from an admin site. Positions stream from a NestJS API over Socket.IO.",
    period: "Nov 2026 — Present",
    status: "In development",
    role: "Solo",
    highlights: ["Mobile + admin site", "Live map"],
    stack: ["React Native", "Expo", "Next.js", "NestJS", "Mapbox"],
    screenshot: moveSyncShot,
    logo: moveSyncLogo,
    icon: Bus,
    accent: "from-yellow-400/25 to-yellow-400/5",
    links: [
      {
        label: "Source",
        variant: "primary",
        locked: sourceLockedMessage,
      },
    ],
  },
  {
    slug: "uisp-paymaya",
    name: "UISP–PayMaya Payment Microservice",
    type: "Payments & billing",
    tagline: "Invoice reconciliation for an ISP billing stack",
    description:
      "Takes PayMaya checkout callbacks and reconciles them against UISP invoices so billing staff stop marking payments by hand. Queued, signature-verified and shipped as a container.",
    period: "Feb 2026 — May 2026",
    status: "In production",
    role: "Team of 2",
    highlights: ["60+ invoices automated", "8 PHPUnit suites"],
    stack: ["Laravel", "MySQL", "Horizon", "Docker", "Nginx"],
    screenshot: uispShot,
    logo: uispLogo,
    icon: CreditCard,
    accent: "from-sky-500/20 to-sky-500/5",
    links: [
      {
        label: "Source",
        variant: "primary",
        locked: sourceLockedMessage,
      },
    ],
    note: "Shown: the customer payment page, with sample invoice data",
  },
  {
    slug: "irisclick",
    name: "IrisClick",
    type: "Assistive technology",
    tagline: "Hands-free computer control by eye tracking",
    description:
      "Moves the cursor with your gaze from an ordinary webcam — click with a wink or dwell, plus an on-screen keyboard and SOS tools. I built the tracking server, the 13-dot calibration flow and the 3D gaze model; the project owner carried it to a v1.2 desktop release.",
    period: "Oct 2026 — Nov 2026",
    status: "Released v1.2",
    role: "Contributor",
    highlights: ["Accessibility"],
    stack: ["Python", "TypeScript", "Supabase", "Whisper"],
    screenshot: irisClickShot,
    logo: null,
    icon: Eye,
    accent: "from-teal-500/20 to-teal-500/5",
    links: [
      {
        label: "View project",
        href: "https://iris-click.vercel.app/",
        variant: "primary",
      },
      {
        label: "Source",
        href: "https://github.com/knoxvillesuazolatribe-bit/Iris-Click",
        variant: "secondary",
      },
    ],
  },
  {
    slug: "nxlogsync",
    name: "NXLogSync",
    type: "Time tracking",
    tagline: "Desktop work-hours logger with automated timesheet sync",
    description:
      "An Electron app for logging the workday — entries, a calendar and an activity heatmap — paired with a NestJS + Puppeteer service that fills in a web-based timesheet on a schedule, sends reminder emails and builds monthly PDF/Excel reports. Ships as a Windows installer that auto-updates from GitHub Releases.",
    period: "Oct 2026",
    status: "Personal project",
    role: "Solo",
    highlights: ["Auto-updating installer"],
    stack: ["Electron", "React", "NestJS", "Prisma", "Puppeteer"],
    screenshot: nxLogSyncShot,
    logo: nxLogSyncLogo,
    icon: CalendarSync,
    accent: "from-violet-500/20 to-violet-500/5",
    links: [
      {
        label: "Download",
        variant: "primary",
        locked: "The installer is shared on request. Click to email the owner for a copy.",
      },
      {
        label: "Source",
        variant: "secondary",
        locked: sourceLockedMessage,
      },
    ],
  },
];

export const earlierProjects: EarlierProject[] = [
  {
    name: "Lost & Found",
    type: "Lost-item registry",
    summary: "A shared ledger for reporting and tracking lost items",
    stack: "Spring Boot",
    origin: "Freelance",
    screenshot: lostAndFoundShot,
    logo: lostAndFoundLogo,
    icon: PackageSearch,
    accent: "from-lime-500/20 to-lime-500/5",
    inGallery: true,
  },
  {
    name: "Public Group Chat",
    type: "Messaging",
    summary: "Real-time group messaging",
    stack: "React · Node.js",
    icon: MessagesSquare,
    accent: "from-indigo-500/20 to-indigo-500/5",
    inGallery: false,
  },
  {
    name: "MovieMoTo",
    type: "Cinema ticketing",
    summary: "Desktop movie ticketing with seat management",
    stack: "C#",
    origin: "Freelance",
    screenshot: movieMoToShot,
    illustration: MovieMoToIllustration,
    icon: Clapperboard,
    accent: "from-red-500/20 to-red-500/5",
    inGallery: true,
  },
  {
    name: "MentorHub",
    type: "Mentoring platform",
    summary: "Fixed scheduling, dashboard filters and mail on a mentoring platform",
    stack: "Laravel",
    origin: "Freelance",
    icon: GraduationCap,
    accent: "from-amber-500/20 to-amber-500/5",
    inGallery: false,
  },
];

export const galleryItems: GalleryItem[] = [
  ...projects.map((project) => ({
    key: project.slug,
    name: project.name,
    type: project.type,
    caption: `${project.status} · ${project.role}`,
    href: `/projects#${project.slug}`,
    screenshot: project.screenshot,
    logo: project.logo,
    illustration: project.illustration,
    icon: project.icon,
    accent: project.accent,
  })),
  ...earlierProjects
    .filter((item) => item.inGallery)
    .map((item) => ({
      key: item.name,
      name: item.name,
      type: item.type,
      caption: `${item.origin ?? "Earlier work"} · ${item.stack}`,
      href: "/projects#earlier-work",
      screenshot: item.screenshot ?? null,
      logo: item.logo ?? null,
      illustration: item.illustration,
      icon: item.icon,
      accent: item.accent,
    })),
];
