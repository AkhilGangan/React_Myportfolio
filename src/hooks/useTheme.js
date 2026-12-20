import { useSyncExternalStore } from "react";

/**
 * Light/dark theme as a tiny shared store, so every consumer (the toggle,
 * the command palette) stays in sync. The `.dark` class on <html> is the
 * source of truth; the inline script in index.html sets it before paint.
 */
const STORAGE_KEY = "theme";
const listeners = new Set();
const root = () => document.documentElement;

const getTheme = () => (root().classList.contains("dark") ? "dark" : "light");

function applyTheme(theme) {
  root().classList.toggle("dark", theme === "dark");
  root().style.colorScheme = theme;
  listeners.forEach((listener) => listener());
}

export function toggleTheme() {
  const next = getTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage unavailable (private mode) — theme still switches for this visit */
  }
  applyTheme(next);
}

// Follow the OS setting until the visitor picks a theme explicitly.
if (typeof window !== "undefined") {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    let stored = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    if (!stored) applyTheme(event.matches ? "dark" : "light");
  });
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");
  return { theme, toggleTheme };
}
