"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAdminStore } from "@/features/admin/store/admin-store";
import { passcodeSchema } from "@/features/admin/validators/admin-validator";

export function PasscodeForm({ onSuccess }: { onSuccess: () => void }) {
  const signIn = useAdminStore((state) => state.signIn);
  const submitting = useAdminStore((state) => state.submitting);
  const serverError = useAdminStore((state) => state.error);
  const clearError = useAdminStore((state) => state.clearError);

  const [passcode, setPasscode] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const error = fieldError ?? serverError;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = passcodeSchema.safeParse(passcode);
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? "Invalid passcode");
      return;
    }
    setPasscode("");
    if (await signIn(parsed.data)) onSuccess();
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="admin-passcode" className="text-[12px]">
          Passcode
        </Label>
        <Input
          id="admin-passcode"
          type="password"
          autoComplete="current-password"
          autoFocus
          value={passcode}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "admin-passcode-error" : undefined}
          disabled={submitting}
          onChange={(event) => {
            setPasscode(event.target.value);
            setFieldError(null);
            if (serverError) clearError();
          }}
          className="text-[13px] md:text-[13px]"
        />
        {error ? (
          <p
            id="admin-passcode-error"
            role="alert"
            className="text-[11px] text-destructive"
          >
            {error}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? "Checking…" : "Unlock"}
      </Button>
    </form>
  );
}
