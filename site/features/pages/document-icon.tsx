import type { LucideProps } from "lucide-react";
import { createElement } from "react";

import { resolveIcon } from "@/features/pages/data/page-assets";

/** Renders a registry icon by its stored key; unknown keys fall back to a default. */
export function DocumentIcon({
  name,
  ...props
}: LucideProps & { name: string | undefined }) {
  return createElement(resolveIcon(name), props);
}
