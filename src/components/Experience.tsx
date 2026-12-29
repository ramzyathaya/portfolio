import { experience, organizations, type Role } from "@/data/experience";

function Item({ role, org, period, points, skills }: Role) {
  return (
    <li className="reveal relative pb-10 pl-8 last:pb-0 sm:pl-10">
      <span aria-hidden="true" className="absolute left-0 top-2 size-3 rounded-full border-2 border-accent bg-bg" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="h3">{role}</h3>
        <p className="small">{period}</p>
      </div>
      <p className="mt-0.5 text-accent">{org}</p>
      <ul className="dash mt-3 leading-relaxed text-muted">{points.map((p) => <li key={p}>{p}</li>)}</ul>
      <p className="small mt-3"><span className="text-ink">Skills used:</span> {skills.join(", ")}</p>
    </li>
  );
}

const Line = () => (
  <div aria-hidden="true" className="absolute bottom-1 left-[5px] top-3 w-0.5 bg-line"><div className="fill-line h-full bg-accent" /></div>
);

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
        <h2 className="h2 reveal">Professional experience</h2>
        <div className="relative"><Line /><ol className="relative">{experience.map((r) => <Item key={r.org} {...r} />)}</ol></div>
        <h2 className="reveal mt-4 text-2xl font-semibold tracking-[-0.025em] lg:mt-6">Organizational experience</h2>
        <ol className="lg:mt-6">{organizations.map((r) => <Item key={r.org} {...r} />)}</ol>
      </div>
    </section>
  );
}
