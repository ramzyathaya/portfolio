import type { Metadata } from "next";
import { RouteStrip } from "@/components/RouteMap";
import { findProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

export function caseMetadata(slug: string): Metadata {
  const { title, summary } = findProject(slug), url = `${site.url}/projects/${slug}/`, full = `${title} | ${site.name}`;
  const images = [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}. ${site.headline}` }];
  return {
    title: full, description: summary, alternates: { canonical: url },
    openGraph: { type: "article", url, title: full, description: summary, siteName: site.name, images },
    twitter: { card: "summary_large_image", title: full, description: summary, images: [images[0].url] },
  };
}

type Props = { slug: string; facts: [string, string][]; children: React.ReactNode };

/** Page frame: the route with this stop marked, the facts, the sections, then the next stop. */
export function CaseStudy({ slug, facts, children }: Props) {
  const project = findProject(slug), next = projects[projects.indexOf(project) + 1];
  return (
    <article>
      <header className="case-head">
        <div className="wrap">
          <RouteStrip current={slug} />
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          {project.github && <a className="more" href={project.github}>View the code on GitHub</a>}
        </div>
      </header>
      <div className="facts">
        <dl className="wrap">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
      {children}
      {next
        ? <a className="next" href={asset(`/projects/${next.slug}/`)}><span className="wrap" style={{ display: "block" }}>Next stop: {next.stop}<strong>{next.title}</strong></span></a>
        : <a className="next" href={asset("/#experience")}><span className="wrap" style={{ display: "block" }}>End of the route<strong>See my experience</strong></span></a>}
    </article>
  );
}

/** Heading beside the text. Anything in `across` takes the full width below. */
export function Part({ title, across, children }: { title: string; across?: React.ReactNode; children: React.ReactNode }) {
  return <section className="wrap split part"><h2>{title}</h2><div className="body">{children}</div>{across && <div className="across">{across}</div>}</section>;
}

export function Steps({ items }: { items: [string, string][] }) {
  return <ol className="steps">{items.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>;
}

export function Points({ items }: { items: string[] }) {
  return <ul className="plain">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

/** Named points: the name, then what there is to say about it. */
export function Terms({ items }: { items: [string, string][] }) {
  return <dl className="terms">{items.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>;
}
