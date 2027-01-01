import { useSyncExternalStore } from "react";

const subscribe = (notify: () => void) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-motion"] });
  return () => observer.disconnect();
};

/** True when <html> carries this data attribute value. The inline script in layout.tsx restores saved values before first paint. */
export const useRootFlag = (key: "theme" | "motion", value: string) =>
  useSyncExternalStore(subscribe, () => document.documentElement.dataset[key] === value, () => false);

export const setRootFlag = (key: "theme" | "motion", value: string) => {
  document.documentElement.dataset[key] = value;
  try { localStorage.setItem(key, value); } catch { /* storage may be blocked */ }
};
