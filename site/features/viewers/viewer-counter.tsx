"use client";

import { useEffect } from "react";
import { Eye } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { hasStoredAdminSession } from "@/store/admin-store";
import { useViewersStore } from "@/store/viewers-store";

const REFRESH_MS = 60_000;

const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const avatarUrl = (seed: string) =>
  `https://api.dicebear.com/11.x/lorelei/svg?seed=${encodeURIComponent(seed)}`;

export function ViewerCounter() {
  const record = useViewersStore((state) => state.record);
  const refresh = useViewersStore((state) => state.refresh);

  useEffect(() => {
    if (hasStoredAdminSession()) return;
    void record();

    const refreshIfVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    const interval = window.setInterval(refreshIfVisible, REFRESH_MS);
    window.addEventListener("focus", refreshIfVisible);
    document.addEventListener("visibilitychange", refreshIfVisible);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refreshIfVisible);
      document.removeEventListener("visibilitychange", refreshIfVisible);
    };
  }, [record, refresh]);

  return (
    <ViewerBadge className="fixed right-4 bottom-4 z-40 bg-background/85 py-1 pr-3 pl-1 backdrop-blur slide-in-from-bottom-2 max-sm:hidden" />
  );
}

/** Inline badge; counter owns fetching. */
export function ViewerBadge({
  className,
  divider = false,
}: {
  className?: string;
  divider?: boolean;
}) {
  const summary = useViewersStore((state) => state.summary);

  if (!summary || summary.total === 0) return null;

  const others = summary.total - summary.recent.length;
  const label = `${summary.total.toLocaleString("en-US")} ${
    summary.total === 1 ? "viewer" : "viewers"
  }`;

  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "flex items-center gap-2 rounded-full animate-in fade-in-0 duration-300",
        className,
      )}
    >
      {divider ? (
        <Separator orientation="vertical" className="mr-0.5 h-4 self-center" />
      ) : null}
      <AvatarGroup>
        {summary.recent.map((viewer) => (
          <Avatar
            key={viewer.seed}
            size="sm"
            className="bg-neutral-100 dark:bg-neutral-200"
          >
            <AvatarImage src={avatarUrl(viewer.seed)} alt="" />
            <AvatarFallback />
          </Avatar>
        ))}
        {others > 0 ? (
          <AvatarGroupCount className="px-1.5 text-[10px] font-medium tabular-nums group-has-data-[size=sm]/avatar-group:w-auto group-has-data-[size=sm]/avatar-group:min-w-6">
            +{compact.format(others)}
          </AvatarGroupCount>
        ) : null}
      </AvatarGroup>
      <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
        <Eye className="size-3" />
        <span className="font-medium text-foreground tabular-nums">
          {summary.total.toLocaleString("en-US")}
        </span>
        {summary.total === 1 ? "viewer" : "viewers"}
      </span>
    </div>
  );
}
