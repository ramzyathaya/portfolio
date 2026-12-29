import { about, site } from "@/data/site";
import { education } from "@/data/education";
import { asset } from "@/lib/asset";
import { Reveal } from "./Reveal";

export function About() {
  const facts = [
    ["Focus", "AI & Machine Learning, Network Engineering, Cybersecurity"],
    ["Location", site.location],
    ["Education", `${education[0].degree}, ${education[0].school}`],
  ];
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass p-6 sm:p-7">
            <div className="flex items-center gap-4">
              <img src={asset("/avatar.webp")} width={176} height={176} loading="lazy" alt="" className="size-[72px] rounded-2xl" />
              <p className="text-xl font-semibold leading-tight tracking-tight">{site.name}</p>
            </div>
            <dl className="mt-6 grid gap-4">
              {facts.map(([term, value]) => (
                <div key={term} className="border-t border-line pt-4">
                  <dt className="text-[15px] text-muted">{term}</dt>
                  <dd className="mt-0.5">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <h2 className="h2">{about.heading}</h2>
            {about.summary.map((p) => <p key={p} className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{p}</p>)}
          </Reveal>
          <ul className="mt-10">
            {about.interests.map(({ title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.05} className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-2">
                  <h3 className="font-medium">{title}</h3>
                  <p className="text-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
