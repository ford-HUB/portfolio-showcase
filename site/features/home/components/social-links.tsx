import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { SocialLink as Social } from "@/features/home/data/profile";

/** One icon link; needs a TooltipProvider above it. */
export function SocialLink({ social }: { social: Social }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            href={social.href}
            target={social.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer noopener"
            aria-label={`${social.label}: ${social.value}`}
            className={buttonVariants({
              size: "icon-sm",
              variant: "ghost",
              className: "text-muted-foreground hover:text-foreground",
            })}
          />
        }
      >
        <social.icon />
      </TooltipTrigger>
      <TooltipContent className="text-[11px]">{social.value}</TooltipContent>
    </Tooltip>
  );
}
