"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

// The newest reveal wins; an older one must not clear the flag it still needs.
let activeReveal: ViewTransition | null = null;

/**
 * Switching theme spreads the new paper out from the button, like ink from a
 * pen point (DESIGN.md, Motion). Browsers without View Transitions, and
 * readers who ask for reduced motion, get a clean cut.
 */
function revealTheme(button: HTMLElement, apply: () => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // A crossfade between inverted palettes passes through unreadable grey, so
  // reduced motion gets a clean cut instead.
  if (reduce || typeof document.startViewTransition !== "function") {
    apply();
    return;
  }
  const root = document.documentElement;
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  root.dataset.themeReveal = "";
  const transition = document.startViewTransition(() => flushSync(apply));
  activeReveal = transition;

  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 480,
          easing: "cubic-bezier(0.33, 1, 0.68, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(() => {});
  transition.finished.finally(() => {
    if (activeReveal === transition) delete root.dataset.themeReveal;
  });
}

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  // resolvedTheme is unknown on the server; keep markup identical until mount.
  // The icons themselves follow the html class in CSS, so they never pop in.
  const isDark = isMounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={(event) =>
        revealTheme(event.currentTarget, () => setTheme(isDark ? "light" : "dark"))
      }
      className={className}
    >
      <SunIcon className="sun size-4" strokeWidth={1.75} aria-hidden />
      <MoonIcon className="moon size-4" strokeWidth={1.75} aria-hidden />
    </button>
  );
}
