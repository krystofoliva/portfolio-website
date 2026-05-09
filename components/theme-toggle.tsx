"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- next-themes hydration guard, standard pattern
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[color:var(--color-muted)] transition-colors hover:text-[color:var(--color-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-accent)]"
    >
      {/* Render both icons to avoid hydration mismatch; opacity swap once mounted */}
      <Sun className={`h-4 w-4 ${mounted && !isDark ? "block" : "hidden"}`} aria-hidden="true" />
      <Moon className={`h-4 w-4 ${mounted && isDark ? "block" : "hidden"}`} aria-hidden="true" />
      {!mounted && <Sun className="h-4 w-4 opacity-0" aria-hidden="true" />}
    </button>
  );
}
