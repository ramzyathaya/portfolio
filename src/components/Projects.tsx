import { ArrowUpRight, MessageSquare } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { GitHubIcon } from "./BrandIcons";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal } from "./Reveal";
import { Spotlight } from "./Spotlight";

const link = "inline-flex min-h-11 items-center gap-2 font-medium text-accent underline-offset-4 hover:underline";

function Links({ project }: { project: Project }) {
  const { github, demo, name } = project;
  return (
    <div className="mt-auto flex flex-wrap gap-x-6 pt-5">
      {github && <a className={link} href={github} aria-label={`${name} on GitHub`}><GitHubIcon size={17} /> GitHub</a>}
      {demo && <a className={link} href={demo} aria-label={`${name} demo`}>Demo <ArrowUpRight size={17} aria-hidden="true" /></a>}
      {!github && !demo && <a className={link} href="#contact">Ask me about this<span className="sr-only"> project: {name}</span> <MessageSquare size={16} aria-hidden="true" /></a>}
    </div>
  );
}

const Tags = ({ tags }: { tags: string[] }) => (
  <ul className="mt-5 flex flex-wrap gap-2">{tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
);

export function Projects() {
  return (
    <section id="projects" className="section border-t border-line">
      <div className="wrap">
        <Reveal><h2 className="h2 mb-10 lg:mb-14">Featured projects</h2></Reveal>
        <div className="grid gap-4">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <Spotlight className="grid lg:grid-cols-2">
                <div className={`grid items-center border-b border-line p-5 sm:p-8 lg:border-b-0 ${i % 2 ? "lg:order-last lg:border-l" : "lg:border-r"}`}><ProjectVisual project={p} /></div>
                <div className="flex flex-col p-6 sm:p-8">
                  {p.name !== p.title && <p className="mb-2 text-[15px] text-muted">{p.name}</p>}
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight sm:text-[1.75rem]">{p.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
                  {p.highlights && <ul className="mt-5 grid gap-2">{p.highlights.map((h) => <li key={h} className="flex gap-3"><span className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />{h}</li>)}</ul>}
                  <Tags tags={p.tags} />
                  <Links project={p} />
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
        {projects.some((p) => !p.image) && <p className="mt-5 text-[15px] text-muted">Project visuals are illustrations, not screenshots.</p>}
      </div>
    </section>
  );
}
