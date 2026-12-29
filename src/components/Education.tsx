import { ArrowRight, ArrowUpRight } from "lucide-react";
import { credentials, education, publication as p } from "@/data/education";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

const block = "reveal grid gap-x-16 gap-y-5 border-t border-line py-8 first-of-type:border-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]";

export function Education() {
  return (
    <section id="education" className="section !pb-6">
      <div className="wrap">
        <h2 className="h2 reveal mb-2">Education, research and credentials</h2>
        <div className={block}>
          <h3 className="h3">Education</h3>
          <ul className="grid gap-6 sm:grid-cols-2">
            {education.map(({ degree, school, detail, period }) => (
              <li key={degree}>
                <h4 className="text-lg font-semibold leading-snug">{degree}</h4>
                <p className="mt-1">{school}</p>
                <p className="small mt-1">{detail}</p>
                <p className="small">{period}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={block}>
          <h3 className="h3">Research</h3>
          <article className="card p-5 sm:p-8">
            <p className="small">{p.status}, {p.venue}</p>
            <h4 className="mt-2 text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl">{p.title}</h4>
            <p className="small mt-3">{p.authors.map((a, i) => <span key={a}>{i > 0 && ", "}{a === site.name ? <strong className="font-semibold text-ink">{a}</strong> : a}</span>)}</p>
            <p className="mt-4 leading-relaxed text-muted">{p.abstract}</p>
            <div className="mt-4 flex flex-wrap gap-x-6">
              <a className="link" href={asset("/projects/iot-intrusion-detection/")}>How the study works <ArrowRight size={17} aria-hidden="true" /></a>
              {p.paperUrl && <a className="link" href={p.paperUrl}>Read the paper <ArrowUpRight size={17} aria-hidden="true" /></a>}
              {p.conferenceUrl && <a className="link" href={p.conferenceUrl}>Conference <ArrowUpRight size={17} aria-hidden="true" /></a>}
            </div>
          </article>
        </div>
        <div className={block}>
          <h3 className="h3">Credentials</h3>
          <ul className="grid gap-6 sm:grid-cols-2">
            {credentials.map(({ name, issuer, note, url }) => (
              <li key={name}><h4 className="text-lg font-semibold leading-snug">{name}</h4><p className="mt-1">{issuer}</p><p className="small mt-1">{note}</p>{url && <a className="link" href={url}>View certificate<span className="sr-only">: {name}</span></a>}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
