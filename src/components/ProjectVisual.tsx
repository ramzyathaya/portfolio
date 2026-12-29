import type { Project } from "@/data/projects";
import { asset } from "@/lib/asset";

const accent = "var(--accent)", line = "var(--line)", muted = "var(--muted)", ink = "var(--ink)", alert = "var(--alert)", solid = "var(--solid)";
const label = { fill: muted, fontSize: 12 };

/** Mixed traffic enters a 1D convolution and leaves sorted into the eight classes. */
function Ids() {
  const classes = ["Benign", "DDoS", "DoS", "Mirai", "Recon", "Spoofing", "Web", "BruteForce"];
  return (
    <svg viewBox="0 0 560 340" role="img" aria-label="Illustration: network traffic passes through a 1D-CNN and is sorted into benign traffic and seven attack classes">
      {classes.map((name, i) => {
        const y = 40 + i * 37, c = i ? alert : accent, inY = 128 + i * 12;
        const d = `M0 ${inY}H150M300 ${170 + (i - 3.5) * 14}C360 ${170 + (i - 3.5) * 14} 350 ${y} 410 ${y}H450`;
        const whole = `M0 ${inY}H170L300 ${170 + (i - 3.5) * 14}C360 ${170 + (i - 3.5) * 14} 350 ${y} 410 ${y}H450`;
        return (
          <g key={name} fill="none">
            <path d={d} stroke={line} strokeWidth="1.5" />
            <path d={whole} pathLength={100} className="flow" stroke={c} strokeWidth="2.5" strokeLinecap="round" style={{ "--d": `${3 + (i % 3) * 0.7}s`, "--w": `${-i * 0.9}s` } as React.CSSProperties} />
            <circle cx="455" cy={y} r="4" fill={c} />
            <text x="468" y={y + 4.5} fill={ink} fontSize="13.5">{name}</text>
          </g>
        );
      })}
      {[[150, 200], [190, 160], [230, 124], [270, 92]].map(([x, h]) => (
        <rect key={x} x={x} y={170 - h / 2} width="26" height={h} rx="6" fill="var(--panel-solid)" stroke={accent} strokeOpacity=".6" />
      ))}
      <text x="150" y="296" {...label}>1D-CNN</text>
      <text x="8" y="112" {...label}>Network flows</text>
    </svg>
  );
}

/** A phone speaks the payment confirmation. */
function PayMe() {
  const bars = [18, 34, 58, 40, 74, 92, 60, 80, 44, 62, 30, 16];
  // A decorative code pattern; it is deliberately not a scannable QR.
  const cells = [0, 1, 2, 4, 6, 7, 9, 11, 12, 13, 15, 17, 18, 20, 22, 23, 24];
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label="Illustration: a phone showing a payment code announces the payment aloud">
      <rect x="44" y="18" width="112" height="204" rx="18" fill="var(--panel-solid)" stroke={muted} strokeOpacity=".5" strokeWidth="1.5" />
      <rect x="84" y="28" width="32" height="5" rx="2.5" fill={muted} opacity=".5" />
      {cells.map((i) => <rect key={i} x={65 + (i % 5) * 14.5} y={56 + Math.floor(i / 5) * 14.5} width="12" height="12" rx="2" fill={ink} />)}
      <rect x="62" y="150" width="76" height="46" rx="9" fill={solid} />
      <path d="M90 173l7 7 14-15" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {bars.map((h, i) => <rect key={i} x={184 + i * 15} y={106 - h / 2} width="7" height={h} rx="3.5" fill={accent} className="bar" style={{ "--w": `${-i * 0.23}s` } as React.CSSProperties} />)}
      <text x="184" y="186" fill={ink} fontSize="15">“Payment received”</text>
    </svg>
  );
}

const visuals = { ids: Ids, payme: PayMe };

export function ProjectVisual({ project }: { project: Project }) {
  if (project.image) return <img src={asset(project.image)} alt={`Screenshot of ${project.name}`} loading="lazy" className="h-full w-full object-cover" />;
  const Visual = visuals[project.visual];
  return <Visual />;
}
