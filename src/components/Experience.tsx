"use client";
import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { experience } from "@/data/experience";
import { Reveal } from "./Reveal";

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  return (
    <section id="experience" className="section border-t border-line">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-16">
        <Reveal><h2 className="h2 lg:sticky lg:top-28">Professional experience</h2></Reveal>
        <ol ref={list} className="relative">
          <li aria-hidden="true" role="presentation" className="absolute bottom-2 left-[5px] top-2 w-0.5 bg-line">
            <motion.div className="h-full origin-top bg-accent" style={{ scaleY: scrollYProgress }} />
          </li>
          {experience.map(({ role, org, period, points }) => (
            <li key={role + org} className="relative pb-11 pl-9 last:pb-0 sm:pl-12">
              <span aria-hidden="true" className="absolute left-0 top-2 size-3 rounded-full border-2 border-accent bg-bg" />
              <Reveal>
                <p className="text-[15px] text-muted">{period}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight">{role}</h3>
                <p className="text-accent">{org}</p>
                <ul className="mt-3 grid list-disc gap-1.5 pl-5 leading-relaxed text-muted">{points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
