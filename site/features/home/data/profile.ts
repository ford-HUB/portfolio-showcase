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
  project?: string;
  org: string;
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
  location: "Basak, Lapu-Lapu City, Cebu",
  currentRole: "Software Engineer at N-PAX Corporation",
  bio: "I build and maintain business systems end to end — ERP modules in C# and .NET, payment microservices in Laravel, and full-stack platforms on Node and PostgreSQL.",
  secondaryBio:
    "Most of my work site close to the data: SQL Server queries and SSRS reports on one side, REST integrations and real-time services on the other.",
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
export const emailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  profile.email,
)}`;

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

export const facts: { label: string; value: string }[] = [
  { label: "Currently", value: "ERP development at N-PAX" },
  { label: "Focus", value: "C# / .NET · Node · Laravel" },
  { label: "Based in", value: "Cebu, PH · GMT+8" },
];

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    project: "ERP · CRM",
    org: "N-PAX Corporation",
    period: "Jun 2026 — Present",
    bullets: [
      "Maintained and enhanced a legacy ERP/CRM/Sales desktop application for **Fuji Electric Philippines** and **Fuji Electric Malaysia**, shipping inventory, purchasing and warehouse management enhancements.",
      "Developed and optimized SQL Server queries, stored procedures and SSRS/RDL reports supporting business operations and reporting.",
      "Diagnosed and resolved production issues by debugging C# WinForms applications, database logic and user-reported defects.",
      "Built and deployed a real-time face recognition service on InsightFace (SCRFD detection, ArcFace embeddings) with ByteTrack tracking for the company's event pass system, powering a TV mode that captures live webcam frames and checks attendees in hands-free.",
      "Shipped a Mail Planner that schedules multi-day email and Viber campaigns to saved audience lists, with a background worker handling delivery, retries and receiver reminders.",
    ],
    stack: [
      "C#",
      ".NET WinForms",
      "MS SQL Server",
      "SSMS",
      "SSRS/RDL",
      "ADO.NET",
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
    project: "UISP–PayMaya Payment Microservice",
    org: "CubeTech Innovations Inc.",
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

export const capstone: ExperienceItem = {
  role: "Full Stack Developer",
  project: "UCLM CARES — Community Extension Management Platform",
  org: "Capstone Project · University of Cebu — Lapu-Lapu and Mandaue",
  period: "Nov 2025 — Jan 2026",
  bullets: [
    "Developed a full-stack platform supporting 7+ user roles, 40+ REST API routes and 50+ database models.",
    "Implemented AI-powered event matching via the Gemini API, plus real-time notifications using Socket.IO and 10+ cron jobs.",
    "Integrated PayMongo payments with idempotent transaction handling, QR attendance, automated PDF certificates and Google/Facebook OAuth.",
  ],
  stack: [
    "React",
    "Vite",
    "Tailwind CSS",
    "Zustand",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Socket.IO",
    "Gemini API",
    "PayMongo",
    "Supabase",
    "Cloudinary",
    "Puppeteer",
    "Google Maps API",
  ],
};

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
      "NextJs",
      "NestJs"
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

export const certifications: string[] = [
  "Linux Fundamentals — CISCO Networking Academy",
  "CCNA: Switching, Routing and Wireless Essentials — CISCO Networking Academy",
  "Linux Unhatched — CISCO Networking Academy",
  "CWD — Creative Web Design, TESDA",
];

export const awards: string[] = [
  "Outstanding Capstone Project Award — University of Cebu Lapu-Lapu and Mandaue, College of Computer Studies (2026)",
  "TryHackMe badges: OWASP, World Wide Web, cat linux.txt",
];

export const competencies: string[] = [
  "Critical Thinking",
  "Problem Solving",
  "Adaptability",
  "Communication",
];

export const languages: string[] = ["English", "Filipino", "Cebuano"];
