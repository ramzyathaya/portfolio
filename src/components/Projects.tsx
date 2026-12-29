import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { asset } from "@/lib/asset";
import { GitHubIcon } from "./BrandIcons";
import { PaymeScreens } from "./PaymeScreens";
import { TrafficDiagram } from "./TrafficDiagram";

const visuals: Record<string, React.ReactNode> = {
  "iot-intrusion-detection": <TrafficDiagram />,
  "payme-qris-audio": <PaymeScreens count={2} />,
};

function Card({ project: p, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="card reveal overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <div className={`grid items-center border-b border-line p-5 sm:p-8 lg:border-b-0 ${flip ? "lg:order-last lg:border-l" : "lg:border-r"}`}>{visuals[p.slug]}</div>
        <div className="p-5 sm:p-8">
          <h3 className="text-2xl font-semibold leading-tight tracking-[-0.025em] sm:text-[1.75rem]">{p.title}</h3>
          <p className="small mt-2">{p.subtitle}</p>
          <p className="mt-4 text-lg leading-relaxed">{p.summary}</p>
          <dl className="mt-5 grid gap-4 leading-relaxed">
            <div><dt className="font-semibold">Problem</dt><dd className="text-muted">{p.problem}</dd></div>
            <div><dt className="font-semibold">My contribution</dt><dd className="text-muted">{p.contribution}</dd></div>
            <div><dt className="font-semibold">Key details</dt><dd className="mt-1 text-muted"><ul className="dash">{p.details.map((d) => <li key={d}>{d}</li>)}</ul></dd></div>
          </dl>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">{p.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        </div>
      </div>
      <div className="grid items-center gap-5 border-t border-line p-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        <dl className="grid grid-cols-3 gap-4 sm:max-w-2xl">
          {p.results.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="small leading-snug">{label}</dt>
              <dd className="whitespace-nowrap text-[clamp(1.2rem,4.6vw,1.9rem)] font-semibold tracking-[-0.03em]">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {p.github && <a className="link" href={p.github}><GitHubIcon size={17} /> GitHub<span className="sr-only">: {p.title}</span></a>}
          {p.paper && <a className="link" href={p.paper}><FileText size={17} aria-hidden="true" /> Paper</a>}
          {p.demo && <a className="link" href={p.demo}>Demo <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">: {p.title}</span></a>}
          <a className="btn btn-main" href={asset(`/projects/${p.slug}/`)}>Read the case study<span className="sr-only">: {p.title}</span> <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2 className="h2 reveal mb-8 lg:mb-10">Featured projects</h2>
        <div className="grid gap-6">{projects.map((p, i) => <Card key={p.slug} project={p} flip={i % 2 === 1} />)}</div>
      </div>
    </section>
  );
}
