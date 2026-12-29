"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** A ring that trails the normal cursor and grows over links. Mouse users only. */
export function Cursor() {
  const [on, setOn] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100), size = useMotionValue(1);
  const spring = { stiffness: 380, damping: 32, mass: 0.5 };
  const sx = useSpring(x, spring), sy = useSpring(y, spring), scale = useSpring(size, spring);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      setOn(true); x.set(e.clientX - 15); y.set(e.clientY - 15);
      size.set((e.target as Element).closest?.("a,button") ? 1.6 : 1);
    };
    const leave = () => setOn(false);
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, [x, y, size]);

  return on ? <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90] size-[30px] rounded-full border border-accent/70" style={{ x: sx, y: sy, scale }} /> : null;
}
