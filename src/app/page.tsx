import { DetectionEvidence, FailoverEvidence, LabelEvidence, LoadEvidence } from "@/components/Evidence";
import { RouteMap } from "@/components/RouteMap";
import { credentials, education, publication } from "@/data/education";
import { experience, organizations } from "@/data/experience";
import { otherProjects, projects } from "@/data/projects";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

/** The chart for each stop, and how it sits next to the text. */
const evidence: Record<string, { chart: React.ReactNode; layout: "wide" | "side" }> = {
  "secure-branch-network": { chart: <FailoverEvidence />, layout: "wide" },
  "netsentry-ai": { chart: <DetectionEvidence />, layout: "side" },
  "iot-intrusion-detection": { chart: <LabelEvidence />, layout: "wide" },
  "payme-qris-audio": { chart: <LoadEvidence />, layout: "side" },
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>{site.headline}</h1>
            <p>{site.intro}</p>
          </div>
          <img src={asset("/portrait.webp")} width={840} height={960} fetchPriority="high" alt={`Portrait of ${site.name} in a navy suit`} />
        </div>
      </section>
      <RouteMap />

      <section className="route" id="projects" aria-label="Projects">
        {projects.map((p) => (
          <article key={p.slug} id={p.slug} className={`stop ${evidence[p.slug].layout}`}>
            <div className="about">
              <p className="plate">{p.stop}</p>
              <h2>{p.title}</h2>
              <p>{p.summary}</p>
              <p className="note">{p.note}</p>
              <p className="note"><b>Tools:</b> {p.tools.join(", ")}</p>
              <a className="more" href={asset(`/projects/${p.slug}/`)}>Read the {p.title} case study</a>
            </div>
            {evidence[p.slug].chart}
          </article>
        ))}
      </section>

      <section className="others">
        <div className="wrap">
          <h2>Two smaller projects</h2>
          <ul>
            {otherProjects.map((o) => <li key={o.title}><h3>{o.title}</h3><p>{o.text}</p><p className="note">{o.period}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="timetable" id="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <ol>
            {[...experience, ...organizations].map((r) => (
              <li key={r.role + r.org}>
                <p className="when">{r.period}</p>
                <div>
                  <h3>{r.role}</h3>
                  <p>{r.org}</p>
                  <ul>{r.points.map((t) => <li key={t}>{t}</li>)}</ul>
                  <p className="note">{r.skills.join(", ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="study" id="education">
        <div className="wrap">
          <h2>Education and research</h2>
          <article className="paper">
            <p className="note">{publication.status}, {publication.venue}</p>
            <h3>{publication.title}</h3>
            <p>{publication.authors.join(", ")}</p>
            {publication.paperUrl && <a className="more" href={publication.paperUrl}>Read the paper</a>}
          </article>
          <ul>
            {education.map((e) => <li key={e.degree}><h3>{e.degree}</h3><p>{e.school}</p><p className="note">{e.detail}</p><p className="note">{e.period}</p></li>)}
            {credentials.map((c) => (
              <li key={c.name}><h3>{c.name}</h3><p>{c.issuer}</p><p className="note">{c.note}</p>{c.url && <a className="more" href={c.url}>View certificate<span className="sr-only">: {c.name}</span></a>}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
