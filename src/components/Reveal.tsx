"use client";
import { motion } from "motion/react";

type Props = { children: React.ReactNode; delay?: number; className?: string };

/** Fades content up the first time it scrolls into view. The large top margin also reveals anything already scrolled past. */
export function Reveal({ children, delay = 0, className }: Props) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "9999px 0px -60px 0px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
