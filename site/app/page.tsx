import { PageRenderer } from "@/features/pages/components/page-renderer";
import { loadPageDocument } from "@/features/pages/services/load-page-document";

export const revalidate = 30;

export default async function Page() {
  return (
    <PageRenderer slug="home" initialDocument={await loadPageDocument("home")} />
  );
}
