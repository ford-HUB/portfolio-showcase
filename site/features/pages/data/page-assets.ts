import type { StaticImageData } from "next/image";
import {
  Award,
  BookOpen,
  Bot,
  Briefcase,
  BriefcaseBusiness,
  Bus,
  Calendar,
  CalendarSync,
  Camera,
  Clapperboard,
  Cloud,
  Code,
  Cpu,
  CreditCard,
  Database,
  Eye,
  Gamepad2,
  Globe,
  GraduationCap,
  HeartHandshake,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Map,
  MessagesSquare,
  Music,
  PackageSearch,
  Palette,
  Rocket,
  Server,
  Shield,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  Terminal,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { apiBaseUrl } from "@/api/_api";
import lostAndFoundLogo from "@/assets/lost-and-found-logo.png";
import moveSyncLogo from "@/assets/movesync-logo.png";
import nxLogSyncLogo from "@/assets/nxlogsync-logo.png";
import potchiLogo from "@/assets/potchi-logo.png";
import caresShot from "@/assets/screenshots/cares-infra.jpg";
import irisClickShot from "@/assets/screenshots/irisclick.jpg";
import lostAndFoundShot from "@/assets/screenshots/lost-and-found.jpg";
import moveSyncShot from "@/assets/screenshots/movesync.jpg";
import movieMoToShot from "@/assets/screenshots/moviemoto.jpg";
import nxLogSyncShot from "@/assets/screenshots/nxlogsync.jpg";
import potchiShot from "@/assets/screenshots/potchi.jpg";
import taraBisitaShot from "@/assets/screenshots/tara-bisita.jpg";
import uispShot from "@/assets/screenshots/uisp.jpg";
import taraBisitaLogo from "@/assets/tara-bisita-logo.png";
import uclmCaresLogo from "@/assets/uclmcares-logo.png";
import uispLogo from "@/assets/uisp-logo.png";

/** Assets are bundled with the site, so documents refer to them by key. */
export const screenshots: Record<string, StaticImageData> = {
  "cares-infra": caresShot,
  irisclick: irisClickShot,
  "lost-and-found": lostAndFoundShot,
  movesync: moveSyncShot,
  moviemoto: movieMoToShot,
  nxlogsync: nxLogSyncShot,
  potchi: potchiShot,
  "tara-bisita": taraBisitaShot,
  uisp: uispShot,
};

export const logos: Record<string, StaticImageData> = {
  "lost-and-found": lostAndFoundLogo,
  movesync: moveSyncLogo,
  nxlogsync: nxLogSyncLogo,
  potchi: potchiLogo,
  "tara-bisita": taraBisitaLogo,
  uclmcares: uclmCaresLogo,
  uisp: uispLogo,
};

export const icons: Record<string, LucideIcon> = {
  award: Award,
  "book-open": BookOpen,
  bot: Bot,
  briefcase: Briefcase,
  "briefcase-business": BriefcaseBusiness,
  bus: Bus,
  calendar: Calendar,
  "calendar-sync": CalendarSync,
  camera: Camera,
  clapperboard: Clapperboard,
  cloud: Cloud,
  code: Code,
  cpu: Cpu,
  "credit-card": CreditCard,
  database: Database,
  eye: Eye,
  gamepad: Gamepad2,
  globe: Globe,
  "graduation-cap": GraduationCap,
  "heart-handshake": HeartHandshake,
  layers: Layers,
  "layout-dashboard": LayoutDashboard,
  lightbulb: Lightbulb,
  map: Map,
  "messages-square": MessagesSquare,
  music: Music,
  "package-search": PackageSearch,
  palette: Palette,
  rocket: Rocket,
  server: Server,
  shield: Shield,
  "shopping-cart": ShoppingCart,
  smartphone: Smartphone,
  sparkles: Sparkles,
  star: Star,
  terminal: Terminal,
  users: Users,
  wrench: Wrench,
};

/** Full class strings so Tailwind generates them. */
export const accents: Record<string, string> = {
  neutral: "from-neutral-500/20 to-neutral-500/5",
  emerald: "from-emerald-500/20 to-emerald-500/5",
  rose: "from-rose-500/20 to-rose-500/5",
  orange: "from-orange-500/20 to-orange-500/5",
  yellow: "from-yellow-400/25 to-yellow-400/5",
  sky: "from-sky-500/20 to-sky-500/5",
  teal: "from-teal-500/20 to-teal-500/5",
  violet: "from-violet-500/20 to-violet-500/5",
  lime: "from-lime-500/20 to-lime-500/5",
  indigo: "from-indigo-500/20 to-indigo-500/5",
  red: "from-red-500/20 to-red-500/5",
  amber: "from-amber-500/20 to-amber-500/5",
};

const keyOf = <T,>(registry: Record<string, T>, value: T | null | undefined) =>
  value == null
    ? undefined
    : Object.entries(registry).find(([, entry]) => entry === value)?.[0];

export const screenshotKey = (image: StaticImageData | null | undefined) =>
  keyOf(screenshots, image);
export const logoKey = (image: StaticImageData | null | undefined) =>
  keyOf(logos, image);
export const iconKey = (icon: unknown) =>
  keyOf<unknown>(icons, icon) ?? "sparkles";
export const accentKey = (accent: string) =>
  keyOf(accents, accent) ?? "neutral";

export const resolveIcon = (key: string | undefined): LucideIcon =>
  (key && icons[key]) || Sparkles;

const MEDIA_PREFIX = "media:";

/** An uploaded image is stored in the document as `media:<uuid>`. */
export const mediaKey = (id: string) => `${MEDIA_PREFIX}${id}`;

export const mediaUrl = (key: string | undefined): string | null =>
  key?.startsWith(MEDIA_PREFIX) && apiBaseUrl
    ? `${apiBaseUrl}/api/v1/media/${encodeURIComponent(key.slice(MEDIA_PREFIX.length))}`
    : null;
