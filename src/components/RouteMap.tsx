import { projects } from "@/data/projects";
import { asset } from "@/lib/asset";

const stations = [
  { x: 190, y: 110 },
  { x: 490, y: 190 },
  { x: 780, y: 110 },
  { x: 1060, y: 190 },
];
const thesis = 2;

/** Home page overview: a drawn map on wide screens, a vertical line on narrow ones. */
export function RouteMap() {
  return (
    <nav className="map" aria-label="Project route">
      <svg viewBox="0 0 1200 290">
        <path d="M-20 110H300L380 190H590L670 110H890L970 190H1230" fill="none" stroke="currentColor" strokeWidth="16" />
        {projects.map(({ slug, stop, short }, i) => {
          const { x, y } = stations[i], above = y === 110, big = i === thesis;
          const label = above ? y - (big ? 70 : 62) : y + 54;
          return (
            <a key={slug} href={`#${slug}`}>
              <rect x={x - 130} y={above ? y - 104 : y - 30} width="260" height="134" fill="transparent" />
              <circle cx={x} cy={y} r={big ? 27 : 19} />
              {big && <circle cx={x} cy={y} r="12" className="core" />}
              <text x={x} y={label} className="verb">{stop}</text>
              <text x={x} y={label + 28}>{short}</text>
            </a>
          );
        })}
      </svg>
      <ol>
        {projects.map(({ slug, stop, short }) => <li key={slug}><a href={`#${slug}`}><b>{stop}</b> {short}</a></li>)}
      </ol>
    </nav>
  );
}

/** Case study header: the same four stops, with the current one marked. */
export function RouteStrip({ current }: { current: string }) {
  return (
    <nav className="strip" aria-label="Project route">
      <ol>
        {projects.map(({ slug, stop, title }) => (
          <li key={slug}>
            <a href={asset(`/projects/${slug}/`)} aria-current={slug === current ? "page" : undefined}>{stop}<span className="sr-only">: {title}</span></a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
