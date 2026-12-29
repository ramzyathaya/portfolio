import { about } from "@/data/site";

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap reveal grid gap-10 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 className="h2 max-w-xl">{about.heading}</h2>
          <div className="mt-6 grid max-w-[42rem] gap-4 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
        <div className="self-end">
          <h3 className="h3 mb-3">{about.rolesHeading}</h3>
          <ul>{about.roles.map((r) => <li key={r} className="border-t border-line py-3">{r}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
