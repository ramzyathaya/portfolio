"use client";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const target = useRef<string | null>(null);
  const { scrollYProgress } = useScroll();

  // Removing the menu cancels a scroll in progress, so mobile links scroll once it has closed.
  const goToTarget = () => {
    if (!target.current) return;
    document.getElementById(target.current)?.scrollIntoView();
    history.pushState(null, "", `#${target.current}`);
    target.current = null;
  };

  // The active section is the last one whose top has passed the upper third of the screen.
  useEffect(() => {
    const update = () => {
      const passed = nav.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight / 3);
      const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? nav[nav.length - 1].id : (passed.at(-1)?.id ?? ""));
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

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/75 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="py-2 text-[17px] font-semibold tracking-tight" aria-label={`${site.name}, back to top`}>Ramzy Athaya</a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? "location" : undefined}
                  className={`relative block px-3 py-2.5 text-[15px] transition-colors hover:text-ink ${active === id ? "text-ink" : "text-muted"}`}>
                  {active === id && <motion.span layoutId="nav" className="absolute inset-x-3 bottom-1 h-0.5 bg-accent" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                  {label}
                </a>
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
      <motion.div className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
      <AnimatePresence onExitComplete={goToTarget}>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" className="overflow-hidden bg-bg md:hidden"
            initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.25 }}>
            <ul className="wrap pb-5 pt-1">
              {nav.map(({ id, label }) => (
                <li key={id} className="border-b border-line last:border-0">
                  <a href={`#${id}`} onClick={(e) => { e.preventDefault(); target.current = id; setOpen(false); }} aria-current={active === id ? "location" : undefined}
                    className={`block py-3.5 text-xl ${active === id ? "text-accent" : ""}`}>{label}</a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
