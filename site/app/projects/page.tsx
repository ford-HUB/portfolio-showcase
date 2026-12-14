import type { Metadata } from "next";

import { PageRenderer } from "@/features/pages/components/page-renderer";
import { loadPageDocument } from "@/features/pages/services/load-page-document";

export const metadata: Metadata = {
  title: "Projects — Cris Dyford C. Bonghanoy",
  description:
    "Selected projects by Cris Dyford C. Bonghanoy — ERP modules, payment microservices and full-stack platforms.",
};

export const revalidate = 30;

export default async function Page() {
  return (
    <PageRenderer
      slug="projects"
      initialDocument={await loadPageDocument("projects")}
    />
  );
}
