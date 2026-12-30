import { asset } from "@/lib/asset";

const screens = {
  overview: { alt: "NetSentry overview page with flow counts, open alerts, a traffic chart and an anomaly timeline", caption: "Overview page. All traffic shown is synthetic demo data." },
  alert: { alt: "NetSentry alert details for a port scan, with severity, response buttons and the highest-scoring flow", caption: "Alert details for a simulated port scan" },
  topology: { alt: "NetSentry topology page: devices linked by lines, with mostly anomalous connections in orange", caption: "Topology built from synthetic flows. Orange lines are at least 20% anomalous." },
};

export function NetSentryScreen({ name }: { name: keyof typeof screens }) {
  const { alt, caption } = screens[name], src = asset(`/projects/netsentry-${name}.webp`);
  return (
    <figure>
      <a href={src} aria-label={`Open full-size image: ${alt}`}><img src={src} width={1440} height={1000} loading="lazy" alt={alt} className="h-auto w-full rounded-xl border border-line" /></a>
      <figcaption className="small mt-2.5 leading-snug">{caption}</figcaption>
    </figure>
  );
}
