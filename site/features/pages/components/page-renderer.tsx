"use client";

import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Separator } from "@/components/ui/separator";
import { useAdminStore } from "@/features/admin/store/admin-store";
import { ContactCard } from "@/features/home/components/contact-card";
import { ExperienceList } from "@/features/home/components/experience-list";
import { ProfileHero } from "@/features/home/components/profile-hero";
import { SelectedWork } from "@/features/home/components/selected-work";
import { SkillsGrid } from "@/features/home/components/skills-grid";
import { EarlierWork } from "@/features/projects/components/earlier-work";
import { ProjectList } from "@/features/projects/components/project-list";
import { ProjectsHeader } from "@/features/projects/components/projects-header";
import { useEditorStore } from "@/features/pages/store/page-editor-store";
import type {
  PageDocument,
  PageSection,
  PageSlug,
  SectionType,
} from "@/features/pages/validators/page-validator";

import { AdminToolbar } from "./admin-toolbar";
import { CardFormDialog } from "./card-form-dialog";
import {
  EditorContext,
  sectionDragId,
  type CardFormTarget,
  type DragData,
} from "./editor-context";
import { PageFooter } from "./page-footer";
import { SectionFrame } from "./section-frame";

const SECTION_COMPONENTS: Record<
  SectionType,
  (props: { section: PageSection }) => ReactNode
> = {
  hero: ProfileHero,
  divider: () => <Separator />,
  gallery: SelectedWork,
  experience: ExperienceList,
  skills: SkillsGrid,
  contact: ContactCard,
  "page-header": ProjectsHeader,
  "project-list": ProjectList,
  "earlier-work": EarlierWork,
};

/**
 * Press and move to drag; a click without movement still edits text. A press
 * inside a focused text field (to select text), a toolbar or a dialog never drags.
 */
class HoldPointerSensor extends PointerSensor {
  static activators = [
    {
      eventName: "onPointerDown" as const,
      handler: ({ nativeEvent }: ReactPointerEvent) => {
        if (!nativeEvent.isPrimary || nativeEvent.button !== 0) return false;
        const target = nativeEvent.target as HTMLElement | null;
        if (!target || target.closest("[data-no-drag]")) return false;
        return !(target.isContentEditable && target.contains(document.activeElement));
      },
    },
  ];
}

/**
 * Space and Enter start a keyboard drag only when the card or section itself
 * has focus; otherwise they would be swallowed while typing in a text field.
 */
class FocusedKeyboardSensor extends KeyboardSensor {
  static activators = [
    {
      eventName: "onKeyDown" as const,
      handler: (
        event: ReactKeyboardEvent,
        ...rest: DropFirst<Parameters<(typeof KeyboardSensor.activators)[0]["handler"]>>
      ) =>
        event.target === event.currentTarget &&
        KeyboardSensor.activators[0].handler(event, ...rest),
    },
  ];
}

type DropFirst<T extends unknown[]> = T extends [unknown, ...infer Rest] ? Rest : never;

/** Sections only swap with sections, and cards only with cards of their own section and group. */
const sameKindCollision: CollisionDetection = (args) => {
  const active = args.active.data.current as DragData | undefined;
  return closestCenter({
    ...args,
    droppableContainers: args.droppableContainers.filter((container) => {
      const data = container.data.current as DragData | undefined;
      if (!active || !data || data.kind !== active.kind) return false;
      return (
        active.kind === "section" ||
        (data.kind === "item" &&
          data.sectionId === active.sectionId &&
          data.group === active.group)
      );
    }),
  });
};

export function PageRenderer({
  slug,
  initialDocument,
}: {
  slug: PageSlug;
  initialDocument: PageDocument;
}) {
  const token = useAdminStore((state) => state.token);
  const restore = useAdminStore((state) => state.restore);
  const page = useEditorStore((state) => state.pages[slug]);
  const load = useEditorStore((state) => state.load);
  const moveSection = useEditorStore((state) => state.moveSection);
  const moveItem = useEditorStore((state) => state.moveItem);
  const [cardForm, setCardForm] = useState<CardFormTarget | null>(null);

  useEffect(() => {
    void restore();
  }, [restore]);

  useEffect(() => {
    if (token) void load(slug);
  }, [token, slug, load]);

  const editing = token !== null && page !== undefined;
  const document = page ? (editing ? page.draft : page.saved) : initialDocument;

  const sensors = useSensors(
    useSensor(HoldPointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(FocusedKeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const onDragStart = useCallback(() => {
    const focused = window.document.activeElement;
    if (focused instanceof HTMLElement && focused.isContentEditable) focused.blur();
  }, []);

  const onDragEnd = useCallback(
    ({ active, over }: DragEndEvent) => {
      const from = active.data.current as DragData | undefined;
      const to = over?.data.current as DragData | undefined;
      if (!from || !to || from.kind !== to.kind) return;
      if (from.kind === "section") {
        moveSection(slug, from.sectionId, to.sectionId);
      } else if (
        to.kind === "item" &&
        from.sectionId === to.sectionId &&
        from.group === to.group
      ) {
        moveItem(slug, from.sectionId, from.itemId, to.itemId);
      }
    },
    [slug, moveSection, moveItem],
  );

  const context = useMemo(
    () => ({ slug, editing, openCardForm: setCardForm }),
    [slug, editing],
  );

  const sections = document.sections.map((section) => {
    const Section = SECTION_COMPONENTS[section.type];
    return (
      <SectionFrame key={section.id} section={section}>
        <Section section={section} />
      </SectionFrame>
    );
  });

  return (
    <EditorContext.Provider value={context}>
      <div
        className="flex min-h-screen flex-col"
        data-editing={editing || undefined}
        onClickCapture={
          editing
            ? (event) => {
                const target = event.target as HTMLElement;
                const link = target.closest("a");
                if (link && !link.closest("[data-admin-toolbar]")) {
                  event.preventDefault();
                }
              }
            : undefined
        }
        onDragStartCapture={editing ? (event) => event.preventDefault() : undefined}
      >
        <main
          className={
            editing
              ? "mx-auto w-full max-w-3xl flex-1 px-6 pt-14 pb-32"
              : "mx-auto w-full max-w-3xl flex-1 px-6 py-14"
          }
        >
          {editing ? (
            <DndContext
              sensors={sensors}
              collisionDetection={sameKindCollision}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            >
              <SortableContext
                items={document.sections.map((section) => sectionDragId(section.id))}
                strategy={verticalListSortingStrategy}
              >
                <div className="flex flex-col gap-8">{sections}</div>
              </SortableContext>
            </DndContext>
          ) : (
            <div className="flex flex-col gap-8">{sections}</div>
          )}
        </main>
        <PageFooter footer={document.footer} />
        {editing ? (
          <>
            <AdminToolbar slug={slug} />
            <CardFormDialog
              target={cardForm}
              sections={document.sections}
              onClose={() => setCardForm(null)}
            />
          </>
        ) : null}
      </div>
    </EditorContext.Provider>
  );
}
