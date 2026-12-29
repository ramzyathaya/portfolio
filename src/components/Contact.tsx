"use client";
import { Check, Copy, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";

export function Contact() {
  const [message, setMessage] = useState("");
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setMessage("Copied"); }
    catch { setMessage("Copy failed"); }
    setTimeout(() => setMessage(""), 2000);
  };
  const row = "flex min-h-14 items-center gap-3 border-t border-line py-3";
  return (
    <section id="contact" className="section relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="halo absolute -bottom-[60%] left-1/2 h-[120%] w-[120%] -translate-x-1/2" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">Let’s Build Something Intelligent.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Interested in collaborating, discussing technology, or exploring new opportunities? Let’s connect.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-main" href={`mailto:${site.email}`}>Send an email <Mail size={17} aria-hidden="true" /></a>
            <button type="button" className="btn" onClick={copy}>
              <span aria-live="polite">{message || "Copy address"}</span>{message === "Copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
            </button>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="self-end">
          <ul className="[overflow-wrap:anywhere]">
            <li><a className={`${row} hover:text-accent`} href={`mailto:${site.email}`}><Mail size={19} className="shrink-0" aria-hidden="true" />{site.email}</a></li>
            <li><a className={`${row} hover:text-accent`} href={site.linkedin.href}><LinkedInIcon size={18} />{site.linkedin.label}</a></li>
            <li><a className={`${row} hover:text-accent`} href={site.github.href}><GitHubIcon size={19} />{site.github.label}</a></li>
            <li className={`${row} border-b`}><MapPin size={19} className="shrink-0" aria-hidden="true" />{site.country}</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
