import { PageRenderer } from "@/features/pages/page-renderer";
import { loadPageDocument } from "@/services/page-document-service";

export const revalidate = 30;

export default async function Page() {
  return (
    <PageRenderer slug="home" initialDocument={await loadPageDocument("home")} />
  );
}
