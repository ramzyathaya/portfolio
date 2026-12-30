function Site({ x, y, w, h, title, text }: { x: number; y: number; w: number; h: number; title: string; text?: string }) {
  return (
    <g textAnchor="middle">
      <rect x={x} y={y} width={w} height={h} rx="12" fill="var(--panel-solid)" stroke="var(--line)" />
      <text x={x + w / 2} y={y + (text ? h / 2 - 5 : h / 2 + 6)} fill="var(--ink)" fontSize="17" fontWeight="600">{title}</text>
      {text && <text x={x + w / 2} y={y + h / 2 + 18} fill="var(--muted)" fontSize="15">{text}</text>}
    </g>
  );
}

/** Both branches reach headquarters through ISP-A, with ISP-B as backup. */
export function TopologyDiagram() {
  const main = ["M110 256V158C110 110 235 130 235 80", "M400 256C400 200 150 230 150 158C150 120 260 130 260 80"];
  const backup = ["M450 256V158C450 110 325 130 325 80", "M160 256C160 200 410 230 410 158C410 120 300 130 300 80"];
  return (
    <svg viewBox="0 0 560 330" className="w-full" role="img" aria-label="Diagram: two branches connect to headquarters through main VPN tunnels over ISP-A and backup tunnels over ISP-B">
      <g fill="none" strokeWidth="2">
        {backup.map((d) => <path key={d} d={d} stroke="var(--muted)" strokeOpacity=".6" strokeDasharray="5 6" />)}
        {main.map((d) => <path key={d} d={d} stroke="var(--accent)" strokeOpacity=".4" />)}
        {main.map((d, i) => <path key={d} d={d} pathLength={100} className="flow" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" style={{ "--d": "3.2s", "--w": `${-i * 1.3}s` } as React.CSSProperties} />)}
      </g>
      <Site x={160} y={8} w={240} h={72} title="Headquarters" text="4 VLANs, access policy" />
      <Site x={60} y={136} w={140} h={46} title="ISP-A" />
      <Site x={360} y={136} w={140} h={46} title="ISP-B" />
      <Site x={20} y={254} w={220} h={68} title="Branch 1" text="Staff and guest VLANs" />
      <Site x={320} y={254} w={220} h={68} title="Branch 2" text="Staff and guest VLANs" />
      <g fontSize="15"><text x="10" y="112" fill="var(--accent)">Main tunnels</text><text x="550" y="112" textAnchor="end" fill="var(--muted)">Backup tunnels</text></g>
    </svg>
  );
}
