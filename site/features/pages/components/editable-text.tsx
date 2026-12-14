"use client";

import type { ElementType, FocusEvent, KeyboardEvent, ReactNode } from "react";

import type { FieldPath, FieldValue } from "@/features/pages/lib/document-ops";
import { useEditorStore } from "@/features/pages/store/page-editor-store";
import { cn } from "@/lib/utils";

import { useEditor } from "./editor-context";

const LIST_SEPARATOR = " · ";

/**
 * The typed text, line breaks included. innerText would apply CSS
 * text-transform, so an uppercase heading would be saved in capitals.
 */
function readText(element: HTMLElement): string {
  let text = "";
  element.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) text += node.textContent ?? "";
    else if (node.nodeName === "BR") text += "\n";
    else if (node instanceof HTMLElement) {
      const block = node.nodeName === "DIV" || node.nodeName === "P";
      text += (block && text ? "\n" : "") + readText(node);
    }
  });
  return text;
}

type EditableTextProps = {
  path: FieldPath;
  value: FieldValue | undefined;
  as?: ElementType;
  className?: string;
  placeholder?: string;
  /** Keep line breaks (Shift+Enter or Enter) instead of committing on Enter. */
  multiline?: boolean;
  /** Edits one entry of a list field; clearing it removes the entry. */
  listIndex?: number;
  /** What visitors see; defaults to the raw text. */
  children?: ReactNode;
};

export function EditableText({
  path,
  value,
  as: Tag = "span",
  className,
  placeholder,
  multiline = false,
  listIndex,
  children,
}: EditableTextProps) {
  const { slug, editing } = useEditor();
  const setField = useEditorStore((state) => state.setField);

  const list = Array.isArray(value) ? value : null;
  const text =
    list && listIndex !== undefined
      ? (list[listIndex] ?? "")
      : list
        ? list.join(LIST_SEPARATOR)
        : typeof value === "string"
          ? value
          : "";

  if (!editing) {
    if (!text && children === undefined) return null;
    return <Tag className={className}>{children ?? text}</Tag>;
  }

  const commit = (raw: string) => {
    const cleaned = multiline
      ? raw.replace(/\n{3,}/g, "\n\n").trim()
      : raw.replace(/\s*\n\s*/g, " ").trim();
    if (cleaned === text) return;
    if (list && listIndex !== undefined) {
      const next = [...list];
      if (cleaned) next[listIndex] = cleaned;
      else next.splice(listIndex, 1);
      setField(slug, path, next);
    } else if (list) {
      setField(
        slug,
        path,
        cleaned
          .split("·")
          .map((part) => part.trim())
          .filter(Boolean),
      );
    } else {
      setField(slug, path, cleaned);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      event.currentTarget.textContent = text;
      event.currentTarget.blur();
    } else if (event.key === "Enter" && !multiline) {
      event.preventDefault();
      event.currentTarget.blur();
    }
  };

  return (
    <Tag
      // Remount on every committed change so React never reconciles the
      // text nodes the browser rewrote while editing.
      key={text}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      spellCheck
      role="textbox"
      aria-multiline={multiline || undefined}
      aria-label={placeholder ?? path.key}
      data-placeholder={placeholder ?? path.key}
      data-editable=""
      onBlur={(event: FocusEvent<HTMLElement>) =>
        commit(readText(event.currentTarget))
      }
      onKeyDown={onKeyDown}
      className={cn(
        className,
        "cursor-text rounded-[3px] outline-none transition-[background-color,box-shadow] hover:bg-primary/5 focus:bg-background focus:shadow-[0_0_0_2px_var(--color-ring)] empty:before:text-muted-foreground/60 empty:before:content-[attr(data-placeholder)]",
        multiline && "whitespace-pre-line",
      )}
    >
      {text}
    </Tag>
  );
}
