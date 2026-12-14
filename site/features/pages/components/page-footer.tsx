import type { PageDocument } from "@/features/pages/validators/page-validator";

import { EditableText } from "./editable-text";

const FOOTER_LINES = ["primary", "secondary"] as const;

export function PageFooter({ footer }: { footer: PageDocument["footer"] }) {
  return (
    <footer className="mx-auto flex w-full max-w-3xl flex-col gap-1 px-6 pb-8 text-center text-[11px] text-muted-foreground">
      {FOOTER_LINES.map((key) => (
        <EditableText
          key={key}
          as="p"
          path={{ scope: "footer", key }}
          value={footer[key]}
          placeholder={`Footer ${key} line`}
        />
      ))}
    </footer>
  );
}
