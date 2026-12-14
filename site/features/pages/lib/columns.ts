/** Literal class names so Tailwind generates them. */
const SM_COLUMNS: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

export const smColumns = (columns: number | undefined, fallback: number) =>
  SM_COLUMNS[columns ?? fallback] ?? SM_COLUMNS[fallback];
