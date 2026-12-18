"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Scheme = "light" | "dark";

const THEME_EVENT = "insiton-theme-change";

function resolveRenderedScheme(): Scheme {
  if (typeof window === "undefined") return "light";
  const meta = document
    .querySelector('meta[name="color-scheme"]')
    ?.getAttribute("content");
  if (meta === "dark") return "dark";
  if (meta === "light") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyScheme(stored: Scheme | null) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const value = stored ?? "light dark";
  if (meta) meta.setAttribute("content", value);
  if (stored) {
    document.documentElement.dataset.theme = stored;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

function subscribeTheme(callback: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onStorage = (e: StorageEvent) => {
    if (e.key !== "color-scheme") return;
    const next =
      e.newValue === "light" || e.newValue === "dark" ? e.newValue : null;
    applyScheme(next);
    callback();
  };

  mq.addEventListener("change", callback);
  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, callback);

  return () => {
    mq.removeEventListener("change", callback);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function subscribeHydration() {
  return () => {};
}

export function ThemeToggle() {
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const rendered = useSyncExternalStore(
    subscribeTheme,
    resolveRenderedScheme,
    () => "light" as Scheme
  );

  function handleToggle() {
    const current = resolveRenderedScheme();
    const target: Scheme = current === "dark" ? "light" : "dark";
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const systemScheme: Scheme = systemPrefersDark ? "dark" : "light";

    try {
      if (target === systemScheme) {
        localStorage.removeItem("color-scheme");
        applyScheme(null);
      } else {
        localStorage.setItem("color-scheme", target);
        applyScheme(target);
      }
    } catch {
      applyScheme(target);
    }

    window.dispatchEvent(new Event(THEME_EVENT));
  }

  const label =
    rendered === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={hydrated ? label : "Toggle color theme"}
      title={hydrated ? label : "Toggle color theme"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-text-primary hover:border-border-strong hover:bg-surface-muted transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {hydrated && rendered === "dark" ? (
        <Sun className="h-4 w-4" strokeWidth={1.75} />
      ) : (
        <Moon className="h-4 w-4" strokeWidth={1.75} />
      )}
    </button>
  );
}
