"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { NetworkCanvas } from "./NetworkCanvas";

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 800], [0, 90]);

  return (
    <section id="top" className="relative overflow-hidden border-b border-line pt-16">
      <NetworkCanvas />
      <div className="wrap relative grid items-end gap-x-10 lg:min-h-[min(calc(100svh-4rem),820px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <motion.div data-reveal className="self-center py-12 lg:py-16" initial="hidden" animate="show" transition={{ staggerChildren: 0.09, delayChildren: 0.45 }}>
          <motion.div data-reveal variants={rise} className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-muted">
            {site.availability.show && <span className="flex items-center gap-2.5"><span className="ping" />{site.availability.label}</span>}
            <span className="flex items-center gap-1.5"><MapPin size={16} aria-hidden="true" />{site.country}</span>
          </motion.div>
          <motion.h1 data-reveal variants={rise} className="text-[clamp(2.5rem,6.3vw,4.9rem)] font-semibold uppercase leading-[0.96] tracking-[-0.045em]">
            Ramzy Athaya Muhammad
          </motion.h1>
          <motion.p data-reveal variants={rise} className="mt-6 max-w-xl text-[clamp(1.25rem,2.2vw,1.6rem)] font-medium leading-snug tracking-tight">{site.tagline}</motion.p>
          <motion.p data-reveal variants={rise} className="mt-3 max-w-lg text-lg leading-relaxed text-muted">{site.intro}</motion.p>
          <motion.div data-reveal variants={rise} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-main">View My Projects <ArrowDown size={17} aria-hidden="true" /></a>
            <a href={asset(site.cv)} download className="btn bg-bg/70">Download CV <Download size={17} aria-hidden="true" /></a>
            <a href="#contact" className="btn bg-bg/70">Contact Me <Mail size={17} aria-hidden="true" /></a>
          </motion.div>
          <motion.div data-reveal variants={rise} className="-ml-3 mt-5 flex">
            <a className="icon-btn" href={site.linkedin.href} aria-label="LinkedIn"><LinkedInIcon /></a>
            <a className="icon-btn" href={site.github.href} aria-label="GitHub"><GitHubIcon /></a>
          </motion.div>
        </motion.div>
        <motion.div data-reveal className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[500px]"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}>
          <div className="halo absolute -inset-[18%]" />
          <motion.img style={{ y: drift }} src={asset("/portrait.webp")} width={840} height={960} fetchPriority="high" alt="Portrait of Ramzy Athaya Muhammad in a navy suit" className="cutout relative block h-auto w-full" />
        </motion.div>
      </div>
    </section>
  );
}
