import type { ReactNode } from "react";

export function SectionHeading({
  children,
  meta,
}: {
  children: ReactNode;
  meta?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 pb-2">
      <h2 className="text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
        {children}
      </h2>
      {meta ? (
        <span className="text-[11px] text-muted-foreground">{meta}</span>
      ) : null}
    </div>
  );
}
