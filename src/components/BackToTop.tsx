"use client";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const update = () => setShow(scrollY > 900);
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  return show ? (
    <a href="#" aria-label="Back to top" className="no-print rise fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-xl border border-line bg-solidpanel hover:border-accent">
      <ArrowUp size={20} aria-hidden="true" />
    </a>
  ) : null;
}
