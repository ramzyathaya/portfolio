import { ArrowDown, Download, Mail } from "lucide-react";
import { highlights, site } from "@/data/site";
import { asset } from "@/lib/asset";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { NetworkCanvas } from "./NetworkCanvas";

const wait = (s: number) => ({ "--w": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section aria-labelledby="headline" className="pt-16">
      <div className="relative overflow-hidden">
        <NetworkCanvas />
        <div className="wrap relative grid items-end gap-x-10 lg:min-h-[min(calc(100svh-11rem),660px)] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div className="self-center py-10 lg:py-14">
            <p className="rise flex flex-wrap items-center gap-x-4 gap-y-1 text-lg">
              <span className="font-semibold">{site.name}</span>
              {site.availability.show && <span className="flex items-center gap-2 text-[15px] text-muted"><span className="size-2 rounded-full bg-[#34d399]" />{site.availability.label}</span>}
            </p>
            <h1 id="headline" className="rise mt-5 text-[clamp(2.3rem,5vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.042em]" style={wait(0.06)}>{site.headline}</h1>
            <p className="rise mt-5 max-w-[37rem] text-lg leading-relaxed text-muted" style={wait(0.12)}>{site.intro}</p>
            <div className="rise mt-7 flex flex-wrap items-center gap-3" style={wait(0.18)}>
              <a href="#projects" className="btn btn-main">View projects <ArrowDown size={17} aria-hidden="true" /></a>
              <a href={asset(site.cv)} download className="btn">Download CV <Download size={17} aria-hidden="true" /></a>
              <a href="#contact" className="btn">Contact <Mail size={17} aria-hidden="true" /></a>
              <span className="flex">
                <a className="icon-btn" href={site.linkedin.href} aria-label="LinkedIn"><LinkedInIcon /></a>
                <a className="icon-btn" href={site.github.href} aria-label="GitHub"><GitHubIcon /></a>
              </span>
            </div>
          </div>
          <img src={asset("/portrait.webp")} width={840} height={960} fetchPriority="high" alt={`Portrait of ${site.name} in a navy suit`}
            className="cutout mx-auto block h-auto w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[470px]" />
        </div>
      </div>
      <div className="border-t border-line bg-solidpanel">
        <dl className="wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ label, value }) => (
            <div key={label} className="border-line py-4 max-sm:border-t max-sm:first:border-0 sm:py-5 lg:border-l lg:pl-6 lg:first:border-0 lg:first:pl-0">
              <dt className="small">{label}</dt>
              <dd className="mt-0.5 pr-3 font-medium leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
