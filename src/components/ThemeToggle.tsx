"use client";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const subscribe = (notify: () => void) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const isLight = () => document.documentElement.dataset.theme === "light";

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);
  const toggle = () => {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage may be blocked */ }
  };
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={light ? "Use dark theme" : "Use light theme"}>
      {light ? <Moon size={19} /> : <Sun size={19} />}
    </button>
  );
}
