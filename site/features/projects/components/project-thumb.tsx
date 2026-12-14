import Image from "next/image";

import { DocumentIcon } from "@/features/pages/components/document-icon";
import { accents, logos, screenshots } from "@/features/pages/data/page-assets";
import { textOf } from "@/features/pages/lib/document-ops";
import type { PageItem } from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

export function ProjectThumb({
  item,
  sizes,
  className,
}: {
  item: PageItem;
  sizes: string;
  className?: string;
}) {
  const screenshot = item.image ? screenshots[item.image] : undefined;
  const logo = item.logo ? logos[item.logo] : undefined;

  if (screenshot) {
    return (
      <div
        className={cn(
          "relative aspect-16/10 w-full shrink-0 overflow-hidden rounded-lg bg-muted ring-1 ring-border",
          className,
        )}
      >
        <Image
          src={screenshot}
          alt={`${textOf(item.fields.name)} screenshot`}
          fill
          sizes={sizes}
          placeholder="blur"
          draggable={false}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex aspect-16/10 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-linear-to-br ring-1 ring-border",
        accents[item.accent ?? "neutral"] ?? accents.neutral,
        className,
      )}
    >
      {logo ? (
        <Image
          src={logo}
          alt=""
          width={56}
          height={56}
          draggable={false}
          className="size-14 rounded-xl object-contain"
        />
      ) : (
        <DocumentIcon name={item.icon} className="size-7 text-foreground/40" />
      )}
    </div>
  );
}
