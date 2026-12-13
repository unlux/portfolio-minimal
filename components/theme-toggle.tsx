"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

// Static for now: motion and the view-transition reveal come back in a later
// pass (docs/redesign.md).
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  // resolvedTheme is unknown on the server; keep markup identical until mount
  const isDark = isMounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={className}
    >
      {isMounted &&
        (isDark ? (
          <SunIcon className="size-4" strokeWidth={1.75} aria-hidden />
        ) : (
          <MoonIcon className="size-4" strokeWidth={1.75} aria-hidden />
        ))}
    </button>
  );
}
