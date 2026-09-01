import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { socials } from "@/features/home/data/profile";

export function SocialLinks() {
  return (
    <TooltipProvider>
      <div className="flex items-center gap-0.5">
        {socials.map((social) => (
          <Tooltip key={social.label}>
            <TooltipTrigger
              render={
                <Button
                  size="icon-sm"
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground"
                  render={
                    <a
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      aria-label={`${social.label}: ${social.value}`}
                    />
                  }
                >
                  <social.icon />
                </Button>
              }
            />
            <TooltipContent className="text-[11px]">
              {social.value}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
