import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/data/education";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="border-t border-line pt-[clamp(72px,10vw,136px)]">
      <div className="wrap">
        <Reveal><h2 className="h2 mb-10 lg:mb-14">Education and research</h2></Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {education.map(({ degree, school, detail, period }, i) => (
            <Reveal key={degree} delay={i * 0.08} className="grid">
              <div className="glass p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 text-muted"><GraduationCap size={24} strokeWidth={1.6} className="text-accent" aria-hidden="true" /><span className="text-[15px]">{period}</span></div>
                <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight">{degree}</h3>
                <p className="mt-1.5 text-muted">{school}</p>
                {detail && <p className="mt-1.5 text-muted">{detail}</p>}
              </div>
            </Reveal>
          ))}
          {certifications.map(({ name, issuer }, i) => (
            <Reveal key={name} delay={i * 0.08} className="grid">
              <div className="glass flex gap-4 p-6 sm:px-8">
                <Award size={24} strokeWidth={1.6} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <div><h3 className="font-medium leading-snug">{name}</h3><p className="mt-1 text-[15px] text-muted">{issuer}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
