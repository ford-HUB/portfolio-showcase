import type { ComponentType, SVGProps } from "react";
import { Phone } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/common/brand-icons";

export type SocialLink = {
  label: string;
  value: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export type ExperienceItem = {
  role: string;
  org: string;
  summary: string;
  period: string;
  bullets: string[];
  stack: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export const profile = {
  name: "Cris Dyford C. Bonghanoy",
  shortName: "Cris Dyford",
  headline: "Software Engineer",
  subheadline: "ERP systems · Backend · Full-stack",
  location: "Lapu-Lapu City, Cebu",
  currentRole: "Software Engineer at N-PAX Corporation",
  bio: "I take products from an empty repo to running in production — interface, API, database and deployment. Web platforms, mobile apps, desktop apps and PWAs, with payments that reconcile correctly and AI services behind their own APIs.",
  secondaryBio:
    "If you need someone who can own a system rather than just a ticket, let's talk.",
  email: "dyfordbonghanoy@gmail.com",
  phone: "+63 991 901 1093",
  github: "github.com/ford-HUB",
  githubUrl: "https://github.com/ford-HUB",
  linkedin: "linkedin.com/in/cris-dyford-c-bonghanoy",
  linkedinUrl:
    "https://www.linkedin.com/in/cris-dyford-c-bonghanoy-4330a62a0",
} as const;

// Opens Gmail's compose window directly instead of handing off to the OS
// default mail client (which is Outlook on most Windows machines).
export function composeEmailHref(subject?: string, body?: string) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: profile.email });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params}`;
}

export const emailHref = composeEmailHref();

// Opens a WhatsApp chat instead of the OS dialer/SMS handler.
export const whatsappHref = `https://wa.me/${profile.phone.replace(/\D/g, "")}`;

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    value: profile.github,
    href: profile.githubUrl,
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: profile.linkedin,
    href: profile.linkedinUrl,
    icon: LinkedinIcon,
  },
  {
    label: "WhatsApp",
    value: profile.phone,
    href: whatsappHref,
    icon: Phone,
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    org: "N-PAX Corporation",
    summary: "ERP/CRM for Fuji Electric, face-recognition check-in",
    period: "Jun 2026 — Present",
    bullets: [
      "Maintained and enhanced a legacy ERP/CRM/Sales desktop application for **Fuji Electric Philippines** and **Fuji Electric Malaysia**, shipping inventory, purchasing and warehouse management enhancements.",
      "Developed and optimized SQL Server queries, stored procedures and SSRS/RDL reports supporting business operations and reporting.",
      "Diagnosed and resolved production issues by debugging C# WinForms applications, database logic and user-reported defects.",
      "Built and deployed a real-time face recognition service on InsightFace (SCRFD detection, ArcFace embeddings) with ByteTrack tracking for the N-PAX Event Pass system, powering a TV mode that captures live webcam frames and checks attendees in hands-free.",
      "Shipped a Mail Planner that schedules multi-day email and Viber campaigns to saved audience lists, with a background worker handling delivery, retries and receiver reminders.",
    ],
    stack: [
      "C#",
      ".NET WinForms",
      "MS SQL Server",
      "SSRS/RDL",
      ".NET Web API",
      "Angular",
      "Python · FastAPI",
      "InsightFace",
      "ONNX Runtime",
      "SignalR",
    ],
  },
  {
    role: "Backend Developer Intern",
    org: "CubeTech Innovations Inc.",
    summary: "UISP–PayMaya payment microservice",
    period: "Feb 2026 — May 2026",
    bullets: [
      "Automated payment status sync for 60+ client invoices from 'Overdue' to 'Paid' via UISP REST API integration.",
      "Configured production deployment with Nginx + PHP-FPM, SSL/HTTPS, rate limiting and Docker Compose containerization.",
      "Wrote 8 PHPUnit test suites covering payment flow, webhook verification, receipt generation and edge cases.",
    ],
    stack: [
      "Laravel",
      "MySQL",
      "Laravel Horizon",
      "Docker",
      "PayMaya",
      "UISP REST API",
      "PHPUnit",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "PHP", "Java", "C#", "Python", "HTML/CSS"],
  },
  {
    label: "Frameworks",
    items: [
      "Node.js",
      "Express.js",
      "React.js",
      "Laravel",
      "Spring Boot",
      ".NET / WinForms",
      "Prisma",
      "Mongoose",
      "Next.js",
      "NestJS",
    ],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MSSQL", "MongoDB", "Supabase", "SSRS/RDL", "REST"],
  },
  {
    label: "Cloud & tooling",
    items: [
      "AWS",
      "Google Cloud Platform",
      "Docker",
      "CI/CD",
      "Linux",
      "Railway",
      "Cloudinary",
      "Postman",
    ],
  },
];

export const education = {
  degree: "BS in Information Technology",
  school: "University of Cebu — Lapu-Lapu and Mandaue",
  detail: "Major in Information Technology",
  period: "Jun 2022 — Jun 2026",
};




