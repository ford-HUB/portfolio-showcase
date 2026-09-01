export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio-theme";

type ThemeState = { theme: Theme; resolved: ResolvedTheme };

const SERVER_STATE: ThemeState = { theme: "system", resolved: "light" };

const listeners = new Set<() => void>();

let state: ThemeState = SERVER_STATE;

function prefersDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function readStoredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {}
  return "system";
}

function resolve(theme: Theme): ResolvedTheme {
  if (theme === "system") return prefersDark() ? "dark" : "light";
  return theme;
}

function commit(theme: Theme) {
  const resolved = resolve(theme);
  document.documentElement.classList.toggle("dark", resolved === "dark");
  document.documentElement.style.colorScheme = resolved;
  state = { theme, resolved };
  listeners.forEach((listener) => listener());
}

if (typeof window !== "undefined") {
  const theme = readStoredTheme();
  state = { theme, resolved: resolve(theme) };

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      if (state.theme === "system") commit("system");
    });
}

export function subscribeToTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getThemeSnapshot() {
  return state;
}

export function getServerThemeSnapshot() {
  return SERVER_STATE;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

export function applyTheme(
  theme: Theme,
  origin: { x: number; y: number } | null,
  flush: (update: () => void) => void,
) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}

  const update = () => flush(() => commit(theme));

  const doc = document as ViewTransitionDocument;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!origin || reducedMotion || !doc.startViewTransition) {
    update();
    return;
  }

  const { x, y } = origin;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  void doc.startViewTransition(update).ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${radius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 620,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  });
}
