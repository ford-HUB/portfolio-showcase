import { Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { emailHref, profile } from "@/features/home/data/profile";

export function ContactCard() {
  return (
    <Card
      id="contact"
      size="sm"
      className="scroll-mt-16 bg-muted/40 px-4 ring-0 outline outline-border"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-0.5">
          <p className="text-sm font-medium">Open to backend and full-stack work</p>
          <p className="text-[11px] text-muted-foreground">
            {profile.phone} · {profile.location}
          </p>
        </div>
        <Button size="sm" nativeButton={false} render={<a href={emailHref} target="_blank" rel="noopener noreferrer" />}>
          <Mail />
          {profile.email}
        </Button>
      </div>
    </Card>
  );
}
