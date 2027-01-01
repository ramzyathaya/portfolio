"use client";
import { Moon, Sun } from "lucide-react";
import { setRootFlag, useRootFlag } from "@/lib/useRootFlag";

export function ThemeToggle() {
  const light = useRootFlag("theme", "light");
  return (
    <button type="button" className="icon-btn" onClick={() => setRootFlag("theme", light ? "dark" : "light")} aria-label={light ? "Use dark theme" : "Use light theme"}>
      {light ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
    </button>
  );
}
