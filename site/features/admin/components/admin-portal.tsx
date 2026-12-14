"use client";

import Link from "next/link";
import { FolderKanban, House, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAdminStore } from "@/features/admin/store/admin-store";

const EDITABLE_PAGES = [
  { href: "/", label: "home", icon: House },
  { href: "/projects", label: "projects", icon: FolderKanban },
];

const expiryFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function AdminPortal({ onNavigate }: { onNavigate: () => void }) {
  const expiresAt = useAdminStore((state) => state.expiresAt);
  const signOut = useAdminStore((state) => state.signOut);

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2">
        {EDITABLE_PAGES.map(({ href, label, icon: Icon }) => (
          <Button
            key={href}
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href={href} onClick={onNavigate} />}
            className="justify-start"
          >
            <Icon data-icon="inline-start" />
            Edit {label}
          </Button>
        ))}
      </div>
      <p className="text-[11px] text-muted-foreground">
        Click any text to edit it. Hold the left mouse button on a card, section
        or button to drag it.
      </p>
      <div className="flex items-center justify-between border-t border-border pt-2.5 text-[11px] text-muted-foreground">
        <span>
          {expiresAt ? `Until ${expiryFormat.format(expiresAt)}` : "Signed in"}
        </span>
        <Button
          variant="ghost"
          size="xs"
          onClick={() => {
            void signOut();
            onNavigate();
          }}
        >
          <LogOut data-icon="inline-start" />
          Sign out
        </Button>
      </div>
    </div>
  );
}
