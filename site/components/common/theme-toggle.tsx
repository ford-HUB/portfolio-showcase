"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Monitor, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  applyTheme,
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeToTheme,
  type Theme,
} from "@/components/common/theme";
import { cn } from "@/lib/utils";

const options: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export function ThemeToggle({ className }: { className?: string }) {
  const { theme } = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  return (
    <TooltipProvider>
      <div
        role="radiogroup"
        aria-label="Colour theme"
        className={cn(
          "inline-flex items-center gap-0.5 rounded-full border border-border bg-background/70 p-0.5 backdrop-blur",
          className,
        )}
      >
        {options.map((option) => {
          const active = theme === option.value;
          return (
            <Tooltip key={option.value}>
              <TooltipTrigger
                render={
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    role="radio"
                    aria-checked={active}
                    aria-label={`${option.label} theme`}
                    onClick={(event) => {
                      const rect =
                        event.currentTarget.getBoundingClientRect();
                      applyTheme(
                        option.value,
                        {
                          x: rect.left + rect.width / 2,
                          y: rect.top + rect.height / 2,
                        },
                        flushSync,
                      );
                    }}
                    className={cn(
                      "rounded-full text-muted-foreground transition-colors duration-300",
                      active &&
                        "bg-muted text-foreground shadow-[inset_0_0_0_1px_var(--border)]",
                    )}
                  >
                    <option.icon
                      className={cn(
                        "transition-transform duration-500",
                        active && option.value === "light" && "rotate-90",
                        active && option.value === "dark" && "-rotate-12",
                      )}
                    />
                  </Button>
                }
              />
              <TooltipContent className="text-[11px]">
                {option.label}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
