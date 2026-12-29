import { BrainCircuit, CodeXml, Network, ShieldCheck } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { Reveal } from "./Reveal";
import { Spotlight } from "./Spotlight";

const icons = { brain: BrainCircuit, shield: ShieldCheck, network: Network, code: CodeXml };

export function Skills() {
  return (
    <section id="skills" className="section border-t border-line">
      <div className="wrap">
        <Reveal><h2 className="h2 mb-10 lg:mb-14">Technical expertise</h2></Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map(({ title, icon, level, skills }, i) => {
            const Icon = icons[icon];
            return (
              <Reveal key={title} delay={(i % 2) * 0.08} className="grid">
                <Spotlight className="p-6 sm:p-8">
                  <Icon size={26} strokeWidth={1.6} className="text-accent" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1 text-[15px] text-muted">{level}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {skills.map((s) => <li key={s} className="tag !text-ink">{s}</li>)}
                  </ul>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
