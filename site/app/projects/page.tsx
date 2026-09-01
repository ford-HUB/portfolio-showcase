import type { Metadata } from "next";

import { ProjectsPage } from "@/features/projects/components/projects-page";

export const metadata: Metadata = {
  title: "Projects — Cris Dyford C. Bonghanoy",
  description:
    "Selected projects by Cris Dyford C. Bonghanoy — ERP modules, payment microservices and full-stack platforms.",
};

export default function Page() {
  return <ProjectsPage />;
}
