"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, LogOut, RotateCcw, ShieldCheck, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAdminStore } from "@/features/admin/store/admin-store";
import { useEditorStore } from "@/features/pages/store/page-editor-store";
import type { PageSlug } from "@/features/pages/validators/page-validator";
import { cn } from "@/lib/utils";

const PAGE_LABELS: Record<PageSlug, { label: string; href: string }> = {
  home: { label: "Home", href: "/" },
  projects: { label: "Projects", href: "/projects" },
};

const savedFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export function AdminToolbar({ slug }: { slug: PageSlug }) {
  const router = useRouter();
  const page = useEditorStore((state) => state.pages[slug]);
  const busy = useEditorStore((state) => state.busy);
  const message = useEditorStore((state) => state.message);
  const save = useEditorStore((state) => state.save);
  const discard = useEditorStore((state) => state.discard);
  const reset = useEditorStore((state) => state.reset);
  const dismissMessage = useEditorStore((state) => state.dismissMessage);
  const signOut = useAdminStore((state) => state.signOut);

  if (!page) return null;
  const dirty = page.draft !== page.saved;
  const canSave = (dirty || !page.persisted) && !busy;
  const other: PageSlug = slug === "home" ? "projects" : "home";

  const status = dirty
    ? "Unsaved changes"
    : page.persisted && page.updatedAt
      ? `Saved ${savedFormat.format(page.updatedAt)}`
      : "Built-in layout · not saved yet";

  const onReset = () => {
    if (
      window.confirm(
        `Reset ${PAGE_LABELS[slug].label} to the built-in layout? This deletes its saved layout from the database.`,
      )
    ) {
      void reset(slug);
    }
  };

  return (
    <div
      data-admin-toolbar=""
      data-no-drag=""
      className="fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4"
    >
      {message ? (
        <div
          role={message.tone === "error" ? "alert" : "status"}
          className={cn(
            "flex max-w-md items-center gap-2 rounded-lg px-3 py-1.5 text-[12px] shadow-md ring-1",
            message.tone === "error"
              ? "bg-destructive/10 text-destructive ring-destructive/30 backdrop-blur"
              : "bg-background text-foreground ring-border",
          )}
        >
          <span>{message.text}</span>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={dismissMessage}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ) : null}

      <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-background/95 p-1 pl-3 text-[12px] shadow-lg ring-1 ring-border backdrop-blur">
        <ShieldCheck className="size-3.5 shrink-0 text-emerald-500" />
        <span className="shrink-0 font-medium">
          Editing {PAGE_LABELS[slug].label}
        </span>
        <span
          className={cn(
            "shrink-0 px-1.5 text-[11px]",
            dirty ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground",
          )}
        >
          {status}
        </span>
        <Button
          size="sm"
          variant="ghost"
          disabled={!dirty || busy}
          onClick={() => discard(slug)}
        >
          Discard
        </Button>
        <Button size="sm" disabled={!canSave} onClick={() => void save(slug)}>
          {busy ? "Saving…" : "Save"}
        </Button>
        <span className="mx-1 h-4 w-px shrink-0 bg-border" />
        <Button
          size="sm"
          variant="ghost"
          nativeButton={false}
          render={<Link href={PAGE_LABELS[other].href} />}
        >
          Edit {PAGE_LABELS[other].label}
          <ArrowUpRight data-icon="inline-end" />
        </Button>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="Reset to the built-in layout"
          title="Reset to the built-in layout"
          disabled={busy || !page.persisted}
          onClick={onReset}
        >
          <RotateCcw />
        </Button>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="Sign out"
          title="Sign out"
          onClick={() => {
            void signOut();
            router.refresh();
          }}
        >
          <LogOut />
        </Button>
      </div>
    </div>
  );
}
