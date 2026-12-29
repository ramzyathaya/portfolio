/** Mixed traffic enters a 1D convolution and leaves sorted into the eight classes. */
export function TrafficDiagram() {
  const classes = ["Benign", "DDoS", "DoS", "Mirai", "Recon", "Spoofing", "Web", "BruteForce"];
  return (
    <svg viewBox="0 0 560 330" className="w-full" role="img" aria-label="Diagram: network traffic passes through a 1D-CNN and is sorted into benign traffic and seven attack classes">
      {classes.map((name, i) => {
        const y = 34 + i * 37, inY = 122 + i * 12, midY = 164 + (i - 3.5) * 14;
        const color = i ? "var(--alert)" : "var(--accent)";
        const out = `${midY}C360 ${midY} 350 ${y} 410 ${y}H450`;
        return (
          <g key={name} fill="none">
            <path d={`M0 ${inY}H150M300 ${out}`} stroke="var(--line)" strokeWidth="1.5" />
            <path d={`M0 ${inY}H170L300 ${out}`} pathLength={100} className="flow" stroke={color} strokeWidth="2.5" strokeLinecap="round"
              style={{ "--d": `${3 + (i % 3) * 0.7}s`, "--w": `${-i * 0.9}s` } as React.CSSProperties} />
            <circle cx="455" cy={y} r="4" fill={color} />
            <text x="468" y={y + 5} fill="var(--ink)" fontSize="15">{name}</text>
          </g>
        );
      })}
      {[[150, 200], [190, 160], [230, 124], [270, 92]].map(([x, h]) => (
        <rect key={x} x={x} y={164 - h / 2} width="26" height={h} rx="6" fill="var(--panel-solid)" stroke="var(--accent)" strokeOpacity=".6" />
      ))}
      <g fill="var(--muted)" fontSize="15"><text x="0" y="106">Network flows</text><text x="150" y="290">1D-CNN</text></g>
    </svg>
  );
}
