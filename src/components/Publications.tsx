import { ArrowUpRight, FileText } from "lucide-react";
import { publication as p } from "@/data/education";
import { Reveal } from "./Reveal";

export function Publications() {
  return (
    <section aria-labelledby="publication" className="pb-[clamp(72px,10vw,136px)] pt-4">
      <div className="wrap">
        <Reveal>
          <div className="edge">
            <article className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-14">
              <div>
                <p className="flex items-center gap-2 text-[15px] text-muted"><FileText size={17} className="text-accent" aria-hidden="true" />{p.kind}, {p.venue}</p>
                <h3 id="publication" className="mt-4 text-[clamp(1.35rem,2.6vw,1.9rem)] font-semibold leading-tight tracking-tight">{p.title}</h3>
                <p className="mt-3 text-[15px] text-muted">{p.authors}</p>
                <p className="mt-5 max-w-2xl leading-relaxed text-muted">{p.abstract}</p>
                {(p.paperUrl || p.conferenceUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.paperUrl && <a className="btn btn-main" href={p.paperUrl}>Read the paper <ArrowUpRight size={17} aria-hidden="true" /></a>}
                    {p.conferenceUrl && <a className="btn" href={p.conferenceUrl}>Conference <ArrowUpRight size={17} aria-hidden="true" /></a>}
                  </div>
                )}
              </div>
              <dl className="grid grid-cols-3 gap-4 self-center lg:grid-cols-1 lg:gap-7">
                {p.results.map(({ value, label }) => (
                  <div key={label} className="flex flex-col-reverse justify-end">
                    <dt className="text-[15px] leading-snug text-muted">{label}</dt>
                    <dd className="text-[clamp(1.4rem,5vw,3rem)] font-semibold leading-tight tracking-[-0.04em] tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
