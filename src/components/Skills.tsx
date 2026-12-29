import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2 className="h2 reveal mb-8 lg:mb-10">Technical expertise</h2>
        {skillGroups.map(({ title, evidence, skills, fundamentals }) => (
          <div key={title} className="reveal grid gap-x-10 gap-y-4 border-t border-line py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:py-7">
            <div>
              <h3 className="h3">{title}</h3>
              <p className="small mt-1">{evidence}</p>
            </div>
            <div>
              <ul className="flex flex-wrap gap-2">{skills.map((s) => <li key={s} className="tag bg-panel">{s}</li>)}</ul>
              {fundamentals && <p className="small mt-3">Fundamentals: {fundamentals.join(", ")}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
