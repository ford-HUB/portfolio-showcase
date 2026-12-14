import type { LucideProps } from "lucide-react";
import { createElement } from "react";

import { resolveIcon } from "@/features/pages/data/page-assets";

export function DocumentIcon({
  name,
  ...props
}: LucideProps & { name: string | undefined }) {
  return createElement(resolveIcon(name), props);
}
