"use client";

import { LockKeyhole, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAdminStore } from "@/features/admin/store/admin-store";

import { AdminPortal } from "./admin-portal";
import { PasscodeForm } from "./passcode-form";

/** Ctrl+Alt+R matched by physical key, because Option+R types "®" on a Mac. */
const isShortcut = (event: KeyboardEvent) =>
  event.ctrlKey &&
  event.altKey &&
  !event.shiftKey &&
  !event.metaKey &&
  event.code === "KeyR";

/** Inside a text field Ctrl+Alt is AltGr on many layouts, so the keys may be typing a character. */
const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/** The only way into admin: a passcode dialog behind Ctrl+Alt+R, on every page. */
export function AdminShortcut() {
  const [open, setOpen] = useState(false);
  const initialized = useAdminStore((state) => state.initialized);
  const signedIn = useAdminStore((state) => state.token !== null);
  const restore = useAdminStore((state) => state.restore);
  const clearError = useAdminStore((state) => state.clearError);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isShortcut(event) || event.repeat || isTyping(event.target)) return;
      event.preventDefault();
      void restore();
      setOpen((value) => !value);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [restore]);

  const close = () => setOpen(false);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) clearError();
      }}
    >
      <DialogContent className="gap-3 sm:max-w-xs">
        <DialogHeader className="gap-1.5">
          <div className="mb-1 flex size-8 items-center justify-center rounded-lg bg-muted">
            {signedIn ? (
              <ShieldCheck className="size-4 text-muted-foreground" />
            ) : (
              <LockKeyhole className="size-4 text-muted-foreground" />
            )}
          </div>
          <DialogTitle className="font-mono">whoami</DialogTitle>
          <DialogDescription className="text-[11px]">
            {signedIn
              ? "Signed in. This page is in edit mode."
              : "Admin access. Enter your passcode to continue."}
          </DialogDescription>
        </DialogHeader>
        {!initialized ? null : signedIn ? (
          <AdminPortal onNavigate={close} />
        ) : (
          <PasscodeForm onSuccess={close} />
        )}
      </DialogContent>
    </Dialog>
  );
}
