"use client";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { asset } from "@/lib/asset";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // The active section is the last one whose top has passed the upper third of the screen.
  useEffect(() => {
    if (location.pathname.includes("/projects/")) { setActive("projects"); return; }
    const update = () => {
      const passed = nav.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight / 3);
      const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd && passed.length ? nav[nav.length - 1].id : (passed.at(-1)?.id ?? ""));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  // Closing the menu cancels a scroll in progress, so scroll on the frame after it has closed.
  const followOnMobile = (e: React.MouseEvent, id: string) => {
    setOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      target.scrollIntoView();
      history.pushState(null, "", `#${id}`);
    }));
  };

  const current = (id: string) => (active === id ? ("true" as const) : undefined);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href={asset("/")} className="py-2 text-[17px] font-semibold tracking-tight">{site.name.split(" ").slice(0, 2).join(" ")}<span className="sr-only">, home</span></a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a href={asset(`/#${id}`)} aria-current={current(id)}
                  className="block border-b-2 border-transparent px-3 py-2.5 text-[15px] text-muted transition-colors hover:text-ink aria-[current]:border-accent aria-[current]:text-ink">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center">
          <ThemeToggle />
          <button ref={menuButton} type="button" className="icon-btn md:hidden" aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-line bg-bg md:hidden">
        <ul className="wrap py-2">
          {nav.map(({ id, label }) => (
            <li key={id} className="border-b border-line last:border-0">
              <a href={asset(`/#${id}`)} onClick={(e) => followOnMobile(e, id)} aria-current={current(id)} className="block py-3.5 text-lg aria-[current]:text-accent">{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
