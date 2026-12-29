import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

const find = (slug: string) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
};

export function caseMetadata(slug: string): Metadata {
  const { title, summary } = find(slug), url = `${site.url}/projects/${slug}/`, full = `${title} | ${site.name}`;
  const images = [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.name }];
  return {
    title: full, description: summary, alternates: { canonical: url },
    openGraph: { type: "article", url, title: full, description: summary, siteName: site.name, images },
    twitter: { card: "summary_large_image", title: full, description: summary, images: [images[0].url] },
  };
}

type Props = { slug: string; fullTitle?: string; facts: [string, string][]; visual: React.ReactNode; children: React.ReactNode };

/** Shared page frame: header, facts, sections and a link to the other project. */
export function CaseStudy({ slug, fullTitle, facts, visual, children }: Props) {
  const project = find(slug), next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="pt-16">
      <header className="wrap grid items-center gap-x-14 gap-y-9 py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:py-14">
        <div>
          <a className="link" href={asset("/#projects")}><ArrowLeft size={17} aria-hidden="true" /> All projects</a>
          <h1 className="mt-3 text-[clamp(2.1rem,4.6vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.04em]">{project.title}</h1>
          {fullTitle && <p className="mt-4 text-lg leading-snug">{fullTitle}</p>}
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{project.summary}</p>
        </div>
        {visual}
      </header>
      <div className="border-y border-line bg-solidpanel">
        <dl className="wrap grid gap-x-8 gap-y-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([label, value]) => <div key={label}><dt className="small">{label}</dt><dd className="mt-0.5 font-medium leading-snug">{value}</dd></div>)}
        </dl>
      </div>
      {children}
      <nav aria-label="Next project" className="border-t border-line bg-solidpanel">
        <a href={asset(`/projects/${next.slug}/`)} className="wrap group flex items-center justify-between gap-6 py-9">
          <span><span className="small block">Next project</span><span className="mt-1 block text-2xl font-semibold tracking-[-0.025em] group-hover:text-accent">{next.title}</span></span>
          <ArrowRight size={26} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
        </a>
      </nav>
    </article>
  );
}

/** Heading on the left, content on the right. */
export function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-4 py-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:py-12 [&+&]:border-t [&+&]:border-line">
      <h2 className="text-2xl font-semibold leading-tight tracking-[-0.025em]">{title}</h2>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 text-[1.0625rem] leading-relaxed">{children}</div>
    </section>
  );
}

export function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="grid">
      {items.map(([title, text], i) => (
        <li key={title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] border-t border-line py-4 first:border-0 first:pt-0">
          <span aria-hidden="true" className="font-semibold text-accent">{i + 1}</span>
          <div><h3 className="font-semibold">{title}</h3><p className="text-muted">{text}</p></div>
        </li>
      ))}
    </ol>
  );
}
