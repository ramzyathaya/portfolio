import { Download, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { CopyEmail } from "./CopyEmail";

export function Contact() {
  const row = "flex min-h-14 items-center gap-3 border-t border-line py-3 transition-colors";
  return (
    <section id="contact" className="section bg-solidpanel">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 className="text-[clamp(2.2rem,5.4vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.042em]">Email me about a role or the research</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">I am looking for work in network engineering and machine learning. Email is the quickest way to reach me.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-main" href={`mailto:${site.email}`}>Send an email</a>
            <CopyEmail email={site.email} />
            <a href={asset(site.cv.file)} download className="btn">{site.cv.label} <Download size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <ul className="self-end [overflow-wrap:anywhere]">
          <li><a className={`${row} hover:text-accent`} href={`mailto:${site.email}`}><Mail size={19} className="shrink-0" aria-hidden="true" />{site.email}</a></li>
          <li><a className={`${row} hover:text-accent`} href={site.linkedin.href}><LinkedInIcon size={18} />{site.linkedin.label}</a></li>
          <li><a className={`${row} hover:text-accent`} href={site.github.href}><GitHubIcon size={19} />{site.github.label}</a></li>
          <li className={row}><MapPin size={19} className="shrink-0" aria-hidden="true" />{site.location}</li>
        </ul>
      </div>
    </section>
  );
}
